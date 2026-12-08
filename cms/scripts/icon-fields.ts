/**
 * Makes the Lucide icons of the website's section components changeable from the CMS.
 *
 *   <Puzzle className="h-5 w-5" />   ->  <CmsIcon k="File__i1" icon={Puzzle} className="h-5 w-5" />
 *   icon: Puzzle  /  Icon={Puzzle}   ->  icon: cmsIcon("File__i2", Puzzle)
 *
 * Until an icon is picked in the admin the coded icon is drawn, so the website looks the same.
 * Icons inside module data lists (`const items__cms = [...]`, read with useCmsData) are left as
 * they are: `npm run registry` gives each list item its own icon field instead.
 * Server components (no "use client") are skipped: icons can't be passed to client code there.
 *
 *   npx tsx scripts/icon-fields.ts           # dry run
 *   npx tsx scripts/icon-fields.ts --apply   # rewrite the files (idempotent: numbering continues)
 */
import { createRequire } from "node:module";
import { readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { Node, Project, ts, type SourceFile } from "ts-morph";

const APPLY = process.argv.includes("--apply");
const FRONT = path.resolve(process.cwd(), "../frontend");
const ROOT = path.join(FRONT, "app/components");
const SKIP_DIRS = new Set(["_unused", "layout"]);
// sections edited through explicit fields (their forms are written by hand), or not sections at all
const SKIP_FILES = new Set(["Container.tsx", "icons.tsx", "drawIcons.tsx", "FAQSection.tsx", "CtaSection.tsx", "TrustedBar.tsx", "ConsultationForm.tsx", "SpeedReport.tsx"]);
const IMPORT = "@/components/cms/CmsIcon";
const lucide = createRequire(path.join(FRONT, "package.json"))("lucide-react") as Record<string, unknown>;
const isIcon = (name: string) => {
  const v = lucide[name] as { displayName?: string; $$typeof?: unknown } | undefined;
  return !!v && typeof v === "object" && !!v.$$typeof && !!v.displayName;
};

function walk(dir: string, out: string[] = []) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) {
      if (!SKIP_DIRS.has(name)) walk(p, out);
    } else if (name.endsWith(".tsx") && !SKIP_FILES.has(name)) out.push(p);
  }
  return out;
}

type Edit = { start: number; end: number; text: string };

function processFile(sf: SourceFile) {
  const src = sf.getFullText();
  if (!/^\s*["']use client["']/.test(src)) return { jsx: 0, refs: 0, skipped: "server component" };
  const imp = sf.getImportDeclarations().filter((d) => d.getModuleSpecifierValue() === "lucide-react" && !d.isTypeOnly());
  const names = new Set<string>();
  for (const d of imp) for (const n of d.getNamedImports()) if (!n.isTypeOnly() && isIcon(n.getName())) names.add((n.getAliasNode() ?? n.getNameNode()).getText());
  if (!names.size) return { jsx: 0, refs: 0 };

  const base = path.basename(sf.getFilePath()).replace(/\.tsx$/, "");
  let n = Math.max(0, ...[...src.matchAll(new RegExp(`"${base}__i(\\d+)"`, "g"))].map((m) => Number(m[1])));
  const key = () => `${base}__i${++n}`;
  const edits: Edit[] = [];
  let jsx = 0;
  let refs = 0;

  sf.forEachDescendant((node) => {
    // A) <Puzzle … /> and <Puzzle …>…</Puzzle>
    if ((Node.isJsxSelfClosingElement(node) || Node.isJsxOpeningElement(node)) && names.has(node.getTagNameNode().getText())) {
      const tag = node.getTagNameNode();
      const name = tag.getText();
      edits.push({ start: tag.getStart(), end: tag.getEnd(), text: `CmsIcon k="${key()}" icon={${name}}` });
      if (Node.isJsxOpeningElement(node)) {
        const close = node.getParentIfKind(ts.SyntaxKind.JsxElement)?.getClosingElement().getTagNameNode();
        if (close) edits.push({ start: close.getStart(), end: close.getEnd(), text: "CmsIcon" });
      }
      jsx++;
      return;
    }
    // B) the icon used as a value
    if (!Node.isIdentifier(node) || !names.has(node.getText())) return;
    const p = node.getParent();
    if (!p) return;
    if (
      Node.isImportSpecifier(p) || Node.isJsxOpeningElement(p) || Node.isJsxSelfClosingElement(p) || Node.isJsxClosingElement(p) ||
      Node.isTypeReference(p) || Node.isTypeQuery(p) || Node.isQualifiedName(p) || Node.isPropertyAccessExpression(p) || Node.isExportSpecifier(p)
    ) return;
    // already wrapped, or the coded fallback of a CmsIcon written above
    const call = node.getFirstAncestorByKind(ts.SyntaxKind.CallExpression);
    if (call && call.getExpression().getText() === "cmsIcon" && call.getArguments()[1] === node) return;
    if (Node.isJsxExpression(p) && p.getParent()?.getKind() === ts.SyntaxKind.JsxAttribute && (p.getParent() as Node).getFirstChild()?.getText() === "icon") {
      const el = p.getFirstAncestor((a) => Node.isJsxSelfClosingElement(a) || Node.isJsxOpeningElement(a));
      if (el && (el as unknown as { getTagNameNode(): Node }).getTagNameNode().getText() === "CmsIcon") return;
    }
    // comparisons (`Icon === Star`) identify the coded icon; they must keep the original
    if (Node.isBinaryExpression(p)) return;
    // module data lists read through useCmsData(): each item gets its own field from the registry
    const decl = node.getFirstAncestorByKind(ts.SyntaxKind.VariableDeclaration);
    if (decl && decl.getName().endsWith("__cms")) return;
    const name = node.getText();
    if (Node.isShorthandPropertyAssignment(p)) edits.push({ start: p.getStart(), end: p.getEnd(), text: `${name}: cmsIcon("${key()}", ${name})` });
    else edits.push({ start: node.getStart(), end: node.getEnd(), text: `cmsIcon("${key()}", ${name})` });
    refs++;
  });

  if (!edits.length) return { jsx, refs };
  let text = src;
  for (const e of edits.sort((a, b) => b.start - a.start)) text = text.slice(0, e.start) + e.text + text.slice(e.end);
  const need = [...(jsx ? ["CmsIcon"] : []), ...(refs ? ["cmsIcon"] : [])];
  const imp2 = new RegExp(`import \\{([^}]*)\\} from "${IMPORT.replace(/[/.]/g, "\\$&")}";`);
  const m = imp2.exec(text);
  if (m) {
    const all = [...new Set([...m[1].split(",").map((s) => s.trim()).filter(Boolean), ...need])].sort();
    text = text.replace(imp2, `import { ${all.join(", ")} } from "${IMPORT}";`);
  } else {
    const lines = text.split("\n");
    let last = -1;
    lines.forEach((l, i) => {
      if (/^import .* from ["'].*["'];?\s*$/.test(l)) last = i;
    });
    lines.splice(last + 1, 0, `import { ${need.sort().join(", ")} } from "${IMPORT}";`);
    text = lines.join("\n");
  }
  if (APPLY) writeFileSync(sf.getFilePath(), text);
  return { jsx, refs };
}

const project = new Project({ compilerOptions: { jsx: ts.JsxEmit.Preserve }, skipAddingFilesFromTsConfig: true });
let files = 0, jsx = 0, refs = 0;
const servers: string[] = [];
for (const f of walk(ROOT)) {
  const sf = project.addSourceFileAtPath(f);
  const hasLucide = /from ["']lucide-react["']/.test(sf.getFullText());
  const r = processFile(sf);
  project.removeSourceFile(sf);
  if ("skipped" in r && r.skipped && hasLucide) servers.push(path.relative(ROOT, f));
  if (r.jsx || r.refs) files++;
  jsx += r.jsx;
  refs += r.refs;
}
console.log(`${APPLY ? "Changed" : "Would change"} ${files} files: ${jsx} icons in markup, ${refs} icons passed as components.`);
if (servers.length) console.log(`Skipped server components with icons: ${servers.join(", ")}`);
if (APPLY) console.log("Next: npm run registry (adds the Icon fields to the admin forms).");

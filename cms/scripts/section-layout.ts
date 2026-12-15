/**
 * Automatic section-wise admin layout. Reads a coded section the way the browser renders it (from the
 * default export, through the components it uses, in JSX order) and turns what it finds into titled
 * cards: one per block of the website (left/right side, a list of cards, a form…).
 *
 * The same walk tells which fields of the shared component files the section really renders, so the
 * admin does not offer inputs that change nothing on that page.
 *
 * Hand-written layouts in components/admin/section-layouts.ts always win over these.
 */
import path from "node:path";
import { Node, SyntaxKind, type JsxOpeningElement, type SourceFile } from "ts-morph";
import type { SectionLayout, SingleField } from "../components/admin/section-layouts";

/* ------------------------------ what a file declares ------------------------------ */

type Ref = { file: string; name: string };
type FileDecls = { top: Map<string, Node>; imports: Map<string, Ref>; reexports: Map<string, Ref>; stars: string[]; main?: Node };

export type Resolve = (from: string, spec: string) => string | null;

function declarations(sf: SourceFile, resolve: Resolve): FileDecls {
  const file = sf.getFilePath();
  const out: FileDecls = { top: new Map(), imports: new Map(), reexports: new Map(), stars: [] };
  for (const s of sf.getStatements()) {
    if (Node.isFunctionDeclaration(s)) {
      const name = s.getName();
      if (name) out.top.set(name, s);
      if (s.isDefaultExport()) out.main = s;
    } else if (Node.isVariableStatement(s)) {
      for (const d of s.getDeclarations()) {
        const init = d.getInitializer();
        if (init) out.top.set(d.getName(), init);
      }
    } else if (Node.isImportDeclaration(s)) {
      const target = resolve(file, s.getModuleSpecifierValue());
      if (!target) continue;
      const def = s.getDefaultImport();
      if (def) out.imports.set(def.getText(), { file: target, name: "default" });
      for (const n of s.getNamedImports()) out.imports.set((n.getAliasNode() ?? n.getNameNode()).getText(), { file: target, name: n.getName() });
    } else if (Node.isExportDeclaration(s)) {
      const spec = s.getModuleSpecifierValue();
      const target = spec ? resolve(file, spec) : null;
      if (spec && !target) continue;
      if (!s.getNamedExports().length && target) out.stars.push(target);
      for (const n of s.getNamedExports()) out.reexports.set((n.getAliasNode() ?? n.getNameNode()).getText(), { file: target ?? path.normalize(file), name: n.getName() });
    }
  }
  if (!out.main) {
    const exp = sf.getExportAssignment((a) => !a.isExportEquals())?.getExpression();
    if (exp) out.main = Node.isIdentifier(exp) ? out.top.get(exp.getText()) : exp;
  }
  return out;
}

/* ------------------------------ the render tree ------------------------------ */

type Tree = {
  items: (string | Tree)[];
  /** the JSX comment above the element */
  comment?: string;
  /** name of the component that renders it */
  component?: string;
  /** an h1/h2: the section's own heading lives here */
  heading?: boolean;
  /** children sit side by side on a wide screen */
  columns?: number;
};

type Scope = { file: string };

/**
 * What a name means where it is written (lexical scope): the value of the nearest `const` above it,
 * null for a parameter or a destructured name (nothing to follow), undefined for a top-level/imported name.
 */
function localValue(name: string, from: Node): Node | null | undefined {
  const bound = (n: Node): boolean => (Node.isIdentifier(n) ? n.getText() === name : n.getDescendantsOfKind(SyntaxKind.BindingElement).some((b) => b.getName() === name));
  for (let a = from.getParent(); a && !Node.isSourceFile(a); a = a.getParent()) {
    if (Node.isBlock(a)) {
      for (const s of a.getStatements()) {
        if (!Node.isVariableStatement(s)) continue;
        for (const d of s.getDeclarations()) {
          if (!bound(d.getNameNode())) continue;
          return Node.isIdentifier(d.getNameNode()) ? (d.getInitializer() ?? null) : null;
        }
      }
    } else if ((Node.isArrowFunction(a) || Node.isFunctionDeclaration(a) || Node.isFunctionExpression(a)) && a.getParameters().some((p) => bound(p.getNameNode()))) {
      return null;
    }
  }
}

const SKIP_ATTRS = new Set(["className", "style", "initial", "animate", "exit", "transition", "variants", "whileInView", "whileHover", "whileTap", "viewport", "key"]);

/** "{/* google search bar *\/}" -> "Google search bar"; developer notes give no title. */
function commentTitle(raw: string): string | undefined {
  const text = raw
    .replace(/^\{\s*\/\*+|\*+\/\s*\}$/g, "")
    .replace(/[─═—–-]{2,}|[=*]{2,}/g, " ")
    .replace(/\([^)]*\)/g, "")
    .split(/[:;.,]| — | – | - /)[0]
    .replace(/\s+/g, " ")
    .trim();
  if (!text || text.length > 44 || text.split(" ").length > 7 || /[<>{}=_]|\bz\b|\bpx\b|%|\b(xl|lg|md|sm|svg|css)\b/i.test(text)) return;
  // notes about the drawing itself, not about a block a visitor sees
  if (/["“”]|^(col|row|item) ?\d|\b(lines?|layers?|backdrop|background|glow|fades?|bleed|connectors?|opens|pedestal|gradient|mask|decorative)\b/i.test(text)) return;
  const plain = text.toLowerCase().replace(/^(the|a) /, "");
  const named: Record<string, string> = {
    copy: "Text side", "left copy": "Left side", visual: "Picture side", left: "Left side", right: "Right side", content: "", header: "Section heading",
    heading: "Section heading", head: "Section heading", background: "", bg: "", top: "Top part", bottom: "Bottom part", middle: "Middle part",
  };
  if (plain in named) return named[plain] || undefined;
  return (plain.charAt(0).toUpperCase() + plain.slice(1)).replace(/\bcta\b/gi, "CTA");
}

/** How many columns the element's children get on a wide screen. */
function columnsOf(open: Node): number | undefined {
  const cls = /className=[{]?[`"']([^`"']*)/.exec(open.getText())?.[1] ?? "";
  if (!/(^|\s)(\w+:)?(grid|flex)(\s|$)/.test(cls)) return;
  const grid = [...cls.matchAll(/(?:^|\s)(?:lg|xl|2xl|md):grid-cols-(?:\[([^\]]+)\]|(\d+))/g)].pop();
  if (grid) return grid[2] ? Number(grid[2]) : grid[1].split("_").length;
  if (/(lg|xl|md):flex-row/.test(cls)) return 2;
}

class Walker {
  private cache = new Map<string, FileDecls>();
  private seen = new Set<Node>();
  readonly used = new Set<string>();

  constructor(private sources: Map<string, SourceFile>, private resolve: Resolve) {}

  private decls(file: string): FileDecls | undefined {
    const key = path.normalize(file);
    let d = this.cache.get(key);
    const sf = this.sources.get(key);
    if (!d && sf) this.cache.set(key, (d = declarations(sf, this.resolve)));
    return d;
  }

  private exported(ref: Ref, depth = 0): { node: Node; file: string } | undefined {
    const d = this.decls(ref.file);
    if (!d || depth > 6) return;
    if (ref.name === "default") return d.main ? { node: d.main, file: ref.file } : undefined;
    const re = d.reexports.get(ref.name);
    if (re && !(path.normalize(re.file) === path.normalize(ref.file) && d.top.has(re.name))) return this.exported(re, depth + 1) ?? this.local(re);
    const node = d.top.get(re?.name ?? ref.name);
    if (node) return { node, file: ref.file };
    for (const star of d.stars) {
      const hit = this.exported({ file: star, name: ref.name }, depth + 1);
      if (hit) return hit;
    }
  }

  private local(ref: Ref) {
    const node = this.decls(ref.file)?.top.get(ref.name);
    return node ? { node, file: ref.file } : undefined;
  }

  private add(key: string, out: Tree) {
    if (this.used.has(key)) return;
    this.used.add(key);
    out.items.push(key);
  }

  /** A name used in the code: follow it to what it renders. */
  private follow(name: string, at: Node, out: Tree, scope: Scope, asComponent: boolean) {
    const local = localValue(name, at);
    if (local === null) return;
    if (local) return this.enter(local, out, scope, asComponent ? name : undefined);
    const d = this.decls(scope.file);
    const top = d?.top.get(name);
    const hit = top ? { node: top, file: scope.file } : d?.imports.has(name) ? this.exported(d.imports.get(name)!) : undefined;
    if (hit) this.enter(hit.node, out, { file: hit.file }, asComponent || /^[A-Z][a-z]/.test(name) ? name : undefined);
  }

  private enter(node: Node, out: Tree, scope: Scope, component?: string) {
    if (this.seen.has(node)) return;
    this.seen.add(node);
    const t: Tree = { items: [], component };
    if (Node.isFunctionDeclaration(node) || Node.isArrowFunction(node) || Node.isFunctionExpression(node)) this.render(node, t, scope);
    else this.visit(node, t, scope);
    if (t.items.length) out.items.push(t);
  }

  /** A component: what it returns, in order, then anything else it can show (messages set by handlers…). */
  render(fn: Node, out: Tree, scope: Scope) {
    const returns: Node[] = [];
    fn.forEachDescendant((n) => {
      if (Node.isReturnStatement(n) && n.getFirstAncestor((a) => Node.isFunctionDeclaration(a) || Node.isArrowFunction(a) || Node.isFunctionExpression(a)) === fn) {
        const e = n.getExpression();
        if (e) returns.push(e);
      }
    });
    const body = Node.isArrowFunction(fn) && !Node.isBlock(fn.getBody()) ? [fn.getBody()] : returns;
    for (const e of body) this.visit(e, out, scope);
    const rest: Tree = { items: [] };
    fn.forEachDescendant((n) => {
      if (Node.isCallExpression(n) && /^(\$t|cmsIcon|useCmsData)$/.test(n.getExpression().getText())) this.visit(n, rest, scope);
    });
    if (rest.items.length) out.items.push(rest);
  }

  private visit(n: Node, out: Tree, scope: Scope): void {
    if (Node.isJsxElement(n) || Node.isJsxSelfClosingElement(n) || Node.isJsxFragment(n)) return this.element(n, out, scope);
    if (Node.isCallExpression(n)) {
      const callee = n.getExpression().getText();
      const [k, d] = n.getArguments();
      if (/^(\$t|cmsIcon|useCmsData)$/.test(callee) && k && Node.isStringLiteral(k)) {
        this.add(k.getLiteralValue(), out);
        // icons drawn inside a data list live in the list's own declaration
        if (callee === "useCmsData" && d && Node.isIdentifier(d)) this.follow(d.getText(), d, out, scope, false);
        return;
      }
    }
    if (Node.isIdentifier(n)) {
      const p = n.getParent();
      if (p && ((Node.isPropertyAccessExpression(p) && p.getNameNode() === n) || (Node.isPropertyAssignment(p) && p.getNameNode() === n))) return;
      return this.follow(n.getText(), n, out, scope, false);
    }
    if (Node.isTypeNode(n)) return;
    n.forEachChild((c) => this.visit(c, out, scope));
  }

  private element(n: Node, out: Tree, scope: Scope) {
    const t: Tree = { items: [] };
    if (!Node.isJsxFragment(n)) {
      const el = (Node.isJsxElement(n) ? n.getOpeningElement() : n) as JsxOpeningElement;
      const tag = el.getTagNameNode().getText();
      const base = tag.replace(/^motion\./, "");
      if (/^(h[12]|H[12]|LH2)$/.test(base)) t.heading = true;
      t.columns = columnsOf(el);
      for (const a of el.getAttributes()) {
        if (!Node.isJsxAttribute(a)) {
          this.visit(a, t, scope);
          continue;
        }
        const name = a.getNameNode().getText();
        if (SKIP_ATTRS.has(name)) continue;
        const init = a.getInitializer();
        if (tag === "CmsIcon" && name === "k" && init && Node.isStringLiteral(init)) this.add(init.getLiteralValue(), t);
        else if (init && !Node.isStringLiteral(init)) this.visit(init, t, scope);
      }
      if (/^[A-Z]/.test(tag) && tag !== "CmsIcon" && tag !== "Image") this.follow(tag.split(".")[0], el.getTagNameNode(), t, scope, true);
    }
    if (Node.isJsxElement(n) || Node.isJsxFragment(n)) {
      let comment: string | undefined;
      for (const child of n.getJsxChildren()) {
        if (Node.isJsxText(child)) continue;
        if (Node.isJsxExpression(child) && !child.getExpression()) {
          comment = commentTitle(child.getText()) ?? comment;
          continue;
        }
        const wrap: Tree = { items: [], comment };
        comment = undefined;
        this.visit(child, wrap, scope);
        if (wrap.items.length) t.items.push(wrap);
      }
    }
    if (t.items.length) out.items.push(t);
  }
}

/* ------------------------------ tree -> cards ------------------------------ */

export type LayoutInfo = { type: string; label: string; value: unknown; headingId?: string };

type Card = { title?: string; fields: string[]; heading?: boolean };
/** cards that sit side by side on the website */
type Block = { cards: Card[]; columns?: number };

const LIMIT = 12;

const keysOf = (t: Tree): string[] => t.items.flatMap((i) => (typeof i === "string" ? [i] : keysOf(i)));
const hasHeading = (t: Tree): boolean => !!t.heading || t.items.some((i) => typeof i !== "string" && hasHeading(i));
const hasTitled = (t: Tree): boolean => t.items.some((i) => typeof i !== "string" && ((!!i.comment && keysOf(i).length > 1) || hasTitled(i)));

const spaced = (s: string) => s.replace(/__cms$/, "").replace(/[_-]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").trim();
const sentence = (s: string) => {
  const t = spaced(s).toLowerCase();
  return (t.charAt(0).toUpperCase() + t.slice(1)).replace(/\bcta(s?)\b/gi, "CTA$1").replace(/^(Background|Bg)$/, "");
};

/** Cut the tree into cards of a readable size, keeping what belongs together together. */
function split(t: Tree): Block[] {
  // a wrapper with one child: the child is what matters, the wrapper's name is a fallback
  if (t.items.length === 1 && typeof t.items[0] !== "string") {
    const child = t.items[0];
    return split({ ...child, comment: child.comment ?? t.comment, component: child.component ?? t.component, heading: child.heading || t.heading, columns: child.columns ?? t.columns });
  }
  const keys = keysOf(t);
  const title = t.comment ?? (t.component && !/^(Panel|Inner|Reveal|Container|Section|Wrapper|Background|Bg)/.test(t.component) ? sentence(t.component) : undefined);
  if (keys.length <= LIMIT && !hasTitled(t)) return keys.length ? [{ cards: [{ title, fields: keys, heading: hasHeading(t) }] }] : [];

  const blocks: Block[] = [];
  let loose: Card | undefined;
  for (const item of t.items) {
    if (typeof item === "string") {
      if (!loose) blocks.push({ cards: [(loose = { fields: [], heading: t.heading })] });
      loose.fields.push(item);
    } else {
      loose = undefined;
      blocks.push(...split(item));
    }
  }
  // small neighbours without a name of their own become one card
  const merged: Block[] = [];
  for (const b of blocks) {
    const prev = merged[merged.length - 1];
    const a = prev?.cards[0];
    const c = b.cards[0];
    const small = (x: Card) => x.fields.length <= 3 && !x.title;
    if (prev && prev.cards.length === 1 && b.cards.length === 1 && a && (small(a) || small(c)) && a.fields.length + c.fields.length <= LIMIT && !(a.title && c.title)) {
      prev.cards[0] = { title: a.title ?? c.title, fields: [...a.fields, ...c.fields], heading: a.heading || c.heading };
    } else merged.push(b);
  }
  // a named block that fits in one card stays one card
  if (merged.length === 1 && title && merged[0].cards.length === 1) merged[0].cards[0].title ??= title;
  if (t.columns && t.columns > 1 && merged.length > 1 && merged.length <= 3 && merged.every((b) => b.cards.length === 1)) {
    return [{ cards: merged.map((b) => b.cards[0]), columns: merged.length }];
  }
  return merged;
}

/** One- or two-field blocks join their neighbour, so the form is not a stack of tiny boxes. */
function joinSmall(blocks: Block[]): Block[] {
  const out: Block[] = [];
  for (const b of blocks) {
    const prev = out[out.length - 1];
    const a = prev?.cards[0];
    const c = b.cards[0];
    if (a && prev.cards.length === 1 && b.cards.length === 1 && Math.min(a.fields.length, c.fields.length) <= 2 && a.fields.length + c.fields.length <= LIMIT) {
      const [big, other] = a.fields.length >= c.fields.length ? [a, c] : [c, a];
      const stem = /^(.*\D) \d+$/.exec(a.title ?? "")?.[1];
      const numbered = stem && c.title?.startsWith(`${stem} `) ? `${stem}s` : undefined;
      prev.cards[0] = {
        title: a.heading || c.heading ? "Section heading" : (numbered ?? (a.title?.endsWith("s") && stem === undefined && c.title?.startsWith(a.title.slice(0, -1)) ? a.title : (big.title ?? other.title))),
        fields: [...a.fields, ...c.fields],
        heading: a.heading || c.heading,
      };
    } else out.push(b);
  }
  return out;
}

/** A card without a comment or component name is named after what is in it. */
function nameFor(card: Card, info: Map<string, LayoutInfo>, index: number): string {
  const fields = card.fields.map((k) => info.get(k)).filter(Boolean) as LayoutInfo[];
  if (card.heading && index === 0) return "Section heading";
  const lists = fields.filter((f) => f.type === "list" || f.type === "textlist");
  if (lists.length === 1 && fields.length <= 3) return lists[0].label;
  if (fields.every((f) => f.type === "image")) return "Pictures";
  if (fields.every((f) => f.type === "icon")) return "Icons";
  if (fields.filter((f) => /^(Placeholder|Option)/.test(f.label)).length >= 2) return "Form";
  if (fields.every((f) => f.type === "href" || /^(Link text|Button text)/.test(f.label))) return "Buttons";
  const text = fields.find((f) => typeof f.value === "string" && ["text", "textarea", "richinline"].includes(f.type) && /\p{L}{3}/u.test(f.value as string));
  const plain = String(text?.value ?? "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  if (plain) return plain.length > 38 ? `${plain.slice(0, 37)}…` : plain;
  return index === 0 ? "Section heading" : "More content";
}

/** Short values share a row with their neighbour, so the form stays short. */
function entries(card: Card, info: Map<string, LayoutInfo>): SingleField[] {
  const list: SingleField[] = card.fields.map((name) => {
    const f = info.get(name)!;
    const value = typeof f.value === "string" ? f.value : "";
    const own = name.split("__").pop() ?? "";
    const video = { videoLink: "Video button", videoNote: "Video button: small line", videoIcon: "Video button: icon" }[own];
    if (video) return { name, label: video };
    // "badgeIcon" -> "Badge icon", "mapHeartIcon" -> "Map heart icon", "productImage2" -> "Product image 2"
    if (f.type === "icon" && /^[a-z][a-zA-Z]*Icon$/.test(own)) return { name, label: sentence(own) };
    const picture = f.type === "image" ? /^([a-z][a-zA-Z]*Image)(\d*)$/.exec(own) : null;
    if (picture) return { name, label: `${sentence(picture[1])} ${picture[2]}`.trim(), smallPreview: /\.svg(\?|$)/i.test(value) || undefined };
    if (f.type === "list" || f.type === "textlist") return { name, label: f.type === "textlist" ? `${f.label} (one per line)` : f.label };
    if (f.type === "icon") return { name, label: f.label };
    if (f.type === "image") return { name, smallPreview: /\.svg(\?|$)|logo|icon/i.test(`${value} ${name}`) || undefined };
    return { name };
  });
  const short = (e: SingleField) => {
    const f = info.get(e.name)!;
    if (f.headingId) return false;
    if (f.type === "icon" || f.type === "number") return true;
    if (f.type !== "text" || /^(Link text|Button text|Link URL|Image alt)/.test(f.label)) return false;
    return String(f.value ?? "").length <= 24;
  };
  for (let i = 0; i + 1 < list.length; i++) {
    if (short(list[i]) && short(list[i + 1])) {
      list[i].half = true;
      list[i + 1].half = true;
      i++;
    }
  }
  return list;
}

/* ------------------------------ one section ------------------------------ */

export function sectionLayout({
  root,
  sources,
  resolve,
  info,
}: {
  /** the section component's file */
  root: string;
  sources: Map<string, SourceFile>;
  resolve: Resolve;
  /** every field the section's files offer */
  info: Map<string, LayoutInfo>;
}): { layout?: SectionLayout; used: Set<string> } {
  const walker = new Walker(sources, resolve);
  const sf = sources.get(path.normalize(root));
  const main = sf && declarations(sf, resolve).main;
  const tree: Tree = { items: [] };
  if (main) walker.render(main, tree, { file: root });

  const blocks = joinSmall(
    split(tree)
      .map((b) => ({ ...b, cards: b.cards.map((c) => ({ ...c, fields: c.fields.filter((k) => info.has(k)) })).filter((c) => c.fields.length) }))
      .filter((b) => b.cards.length),
  );
  if (!blocks.length) return { used: walker.used };

  const titles = new Map<string, number>();
  let index = 0;
  // three narrow columns squeeze a list of cards: stack those instead
  const hasList = (b: Block) => b.cards.some((c) => c.fields.some((k) => info.get(k)?.type === "list"));
  const rows = blocks.map((b) => ({
    columns: b.cards.length === 2 ? "@5xl:grid-cols-2" : b.cards.length === 3 && !hasList(b) ? "@5xl:grid-cols-3" : undefined,
    cards: b.cards.map((c) => {
      let title = c.title ?? nameFor(c, info, index);
      index++;
      const n = (titles.get(title) ?? 0) + 1;
      titles.set(title, n);
      if (n > 1) title = `${title} (${n})`;
      return { title, fields: entries(c, info) };
    }),
  }));
  return { layout: { rows }, used: walker.used };
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogHero from "../../../components/blog/BlogHero";
import BlogGrid from "../../../components/blog/BlogGrid";
import { cmsCategories, cmsPosts } from "../../../../lib/blog";
import CmsSections from "../../../../components/cms/CmsSections";

type Props = { params: Promise<{ tag: string }> };

const readTag = async (params: Props["params"]) => {
  const { tag } = await params;
  try {
    return decodeURIComponent(tag).trim().toLowerCase();
  } catch {
    return "";
  }
};

/** /blog/tag/<tag>: every published article that carries the tag (the tag card on a post links here). */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = await readTag(params);
  const posts = (await cmsPosts()).filter((p) => p.tags?.includes(tag));
  if (!tag || posts.length === 0) return { title: "Tag not found | ProManage", robots: { index: false } };
  const title = `#${tag} Articles | ProManage Blog`;
  const description = `${posts.length} ${posts.length === 1 ? "article" : "articles"} tagged ${tag} from the ProManage team.`;
  return { title, description, robots: { index: false, follow: true }, openGraph: { title, description, type: "website" } };
}

export default async function BlogTagPage({ params }: Props) {
  const tag = await readTag(params);
  const [posts, categories] = await Promise.all([cmsPosts(), cmsCategories()]);
  if (!tag || !posts.some((p) => p.tags?.includes(tag))) notFound();
  return (
    <main className="min-h-screen bg-[#fafdfc]">
      <CmsSections
        path="/blog"
        sections={[
          ["hero", <BlogHero key="hero" />],
          ["grid", <BlogGrid key="grid" posts={posts} categories={categories} activeTag={tag} />],
        ]}
      />
    </main>
  );
}

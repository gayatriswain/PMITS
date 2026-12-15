/** One article, whatever file it came from (WordPress export, ProManage JSON, CSV). */
export type NormPost = {
  title: string;
  /** Wanted slug; made from the title when empty. */
  slug?: string;
  /** The article's address on the old site (e.g. "/my-post"); visitors are redirected from it. */
  oldPath?: string;
  redirectFrom?: string[];
  excerpt?: string;
  /** HTML (or plain text with blank lines between paragraphs). */
  content: string;
  featuredImage?: string;
  featuredAlt?: string;
  categories: { name: string; slug?: string }[];
  tags: string[];
  author?: string;
  authorImage?: string;
  authorRole?: string;
  authorBio?: string;
  keyTakeaways?: string[];
  faqs?: { question: string; answer: string }[];
  seo?: { title?: string; description?: string; canonical?: string; ogTitle?: string; ogDescription?: string; ogImage?: string; robotsIndex?: boolean; robotsFollow?: boolean };
  schemaType?: string;
  status: "published" | "draft" | "scheduled";
  publishedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
  featured?: boolean;
  readingTime?: number;
};

export type ParsedFile = {
  format: "WordPress export" | "ProManage JSON" | "WordPress JSON" | "CSV";
  /** Address of the site the file comes from (used to recognise its own links). */
  site?: string;
  posts: NormPost[];
};

export type ImportOptions = {
  /** keep: published stays published. draft: everything is imported as a draft. */
  status: "keep" | "draft";
  /** Download the pictures that live on the old site into this CMS. */
  images: boolean;
  /** A post whose slug already exists: leave it alone, or replace its content with the file's. */
  existing: "skip" | "update";
};

export type ImportReport = {
  format: string;
  found: number;
  toCreate: number;
  toUpdate: number;
  created: number;
  updated: number;
  skipped: { title: string; reason: string }[];
  failed: { title: string; reason: string }[];
  /** Things worth a look that did not stop the import (e.g. a post kept as draft because it has no text). */
  notes: string[];
  newCategories: string[];
  statuses: { published: number; draft: number; scheduled: number };
  images: { total: number; stored: number; failed: string[] };
  /** Links to pages of the old site that are not blog posts (they may not exist on the new site). */
  otherLinks: string[];
  sample: { title: string; status: string; date?: string; categories: string[] }[];
};

export type Progress = { phase: string; done: number; total: number };

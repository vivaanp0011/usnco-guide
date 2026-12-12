import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { mdxComponents } from "@/components/mdx";
import type { LessonMeta } from "./types";
import { getLessonBySlug } from "../../content/curriculum";

const LESSONS_DIR = path.join(process.cwd(), "content/lessons");

// Collect headings while compiling so fragment links work before hydration.
function sectionIndex(items: { id: string; text: string }[]) {
  return () => (tree: { children: unknown[] }) => {
    type ContentNode = {
      type: string;
      depth?: number;
      value?: string;
      children?: ContentNode[];
      data?: { hProperties?: Record<string, string> };
    };
    let tableNumber = 0;
    function nameTables(node: ContentNode) {
      if (node.type === "table") {
        const context = items.at(-1)?.text;
        (node.data ??= {}).hProperties = {
          "aria-label": "Table " + ++tableNumber + (context ? " · " + context : ""),
        };
      } else {
        node.children?.forEach(nameTables);
      }
    }
    for (const raw of tree.children) {
      const node = raw as ContentNode;
      nameTables(node);
      if (node.type !== "heading" || node.depth !== 2) continue;
      const text = node.children?.map((child) => child.value).join("") || "Section";
      const base = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      let id = base;
      for (let i = 2; items.some((item) => item.id === id); ++i) id = base + "-" + i;
      (node.data ??= {}).hProperties = { id };
      items.push({ id, text });
    }
  };
}

export async function compileLessonMdx(slug: string) {
  const filePath = path.join(LESSONS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const sections: { id: string; text: string }[] = [];
  const { content: body } = await compileMDX({
    source: content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath, sectionIndex(sections)],
        rehypePlugins: [rehypeKatex],
      },
    },
  });
  return { frontmatter: data as Record<string, unknown>, body, sections };
}

export function lessonExists(slug: string): boolean {
  return fs.existsSync(path.join(LESSONS_DIR, `${slug}.mdx`));
}

export function getLessonOrThrow(slug: string): LessonMeta {
  const meta = getLessonBySlug(slug);
  if (!meta || meta.status !== "published") {
    throw new Error("Lesson not found");
  }
  return meta;
}

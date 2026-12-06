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

export async function compileLessonMdx(slug: string) {
  const filePath = path.join(LESSONS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const { content: body } = await compileMDX({
    source: content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [rehypeKatex],
      },
    },
  });
  return { frontmatter: data as Record<string, unknown>, body };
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
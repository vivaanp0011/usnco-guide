import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "../../../content/site";
import { Brand } from "./Brand";

export function SiteFooter() {
  return (
    <footer id="app-site-footer" className="mt-auto border-t bg-card">
      <div className="site-width py-12">
        <div className="grid gap-9 text-sm sm:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
              A free, open-source guide by{" "}
              <a href={site.authorUrl} className="link">
                {site.author}
              </a>
              . Independent of the American Chemical Society.
            </p>
          </div>
          <div className="footer-links">
            <h2>Learn</h2>
            <Link href="/study">Study paths</Link>
            <Link href="/lessons">All lessons</Link>
            <Link href="/how-to-study-for-usnco">How to study</Link>
            <Link href="/reference">Chemistry reference</Link>
            <Link href="/curriculum">Curriculum</Link>
          </div>
          <div className="footer-links">
            <h2>Practice</h2>
            <Link href="/diagnostic">Diagnostic</Link>
            <Link href="/practice">Problem bank</Link>
            <Link href="/practice/exam">Past exams</Link>
            <Link href="/progress">My progress</Link>
          </div>
          <div className="footer-links">
            <h2>The guide</h2>
            <Link href="/usnco-2027">2027 exam dates</Link>
            <Link href="/resources">Resources</Link>
            <Link href="/about">About &amp; feedback</Link>
            <a href={site.githubUrl}>
              GitHub <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { practiceTopicIds, problemTopicById } from "./lib/problem-topic-index";

const topics = new Set<string>(practiceTopicIds);

/**
 * Old /practice?topic= and /practice?ids= links become path URLs.
 * Difficulty and status filters stay on the page as a query string.
 */
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname !== "/practice") return NextResponse.next();

  const topicParam = request.nextUrl.searchParams.get("topic");
  const idsParam = request.nextUrl.searchParams.get("ids");
  const firstId = idsParam
    ?.split(",")
    .map((id) => id.trim())
    .find(Boolean);

  let destTopic: string | null = null;
  if (topicParam && topics.has(topicParam)) destTopic = topicParam;
  else if (firstId && problemTopicById[firstId]) destTopic = problemTopicById[firstId];
  else if (topicParam || idsParam) {
    const clean = request.nextUrl.clone();
    clean.pathname = "/practice";
    clean.search = "";
    clean.hash = "";
    return NextResponse.redirect(clean, 308);
  } else {
    return NextResponse.next();
  }

  const dest = request.nextUrl.clone();
  dest.pathname = `/practice/${destTopic}`;
  dest.search = "";
  dest.hash = firstId ? `#${firstId}` : "";
  return NextResponse.redirect(dest, 308);
}

export const config = {
  matcher: "/practice",
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { practiceTopicIds, problemTopicById } from "./lib/problem-topic-index";

const topics = new Set<string>(practiceTopicIds);

/**
 * Legacy /practice?topic= and /practice?ids= links become topic path URLs while
 * preserving valid filter query parameters (difficulty, exam, type, status) and
 * multi-problem id subsets.
 */
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname !== "/practice") return NextResponse.next();

  const topicParam = request.nextUrl.searchParams.get("topic");
  const idsParam = request.nextUrl.searchParams.get("ids");

  if (!topicParam && !idsParam) {
    return NextResponse.next();
  }

  const parsedIds = idsParam
    ? idsParam
        .split(",")
        .map((id) => id.trim())
        .filter((id) => Boolean(id && Object.hasOwn(problemTopicById, id)))
    : [];

  const uniqueIds = [...new Set(parsedIds)];
  const idTopics = [...new Set(uniqueIds.map((id) => problemTopicById[id]))];

  let destTopic: string | null = null;
  if (topicParam && topics.has(topicParam)) {
    destTopic = topicParam;
  } else if (idTopics.length === 1) {
    destTopic = idTopics[0];
  }

  // If valid IDs span multiple topics and no valid topic param was given, stay on /practice?ids=...
  if (!destTopic && uniqueIds.length > 0 && !topicParam) {
    return NextResponse.next();
  }

  const dest = request.nextUrl.clone();
  dest.searchParams.delete("topic");

  if (destTopic) {
    dest.pathname = `/practice/${destTopic}`;
    if (uniqueIds.length === 1) {
      dest.searchParams.delete("ids");
      dest.hash = `#${uniqueIds[0]}`;
    } else if (uniqueIds.length > 1) {
      dest.searchParams.set("ids", uniqueIds.join(","));
      dest.hash = "";
    } else {
      dest.searchParams.delete("ids");
      dest.hash = "";
    }
    return NextResponse.redirect(dest, 308);
  }

  // Invalid topic and/or invalid ids: strip only the invalid params, keep other filters
  if (uniqueIds.length > 0) {
    dest.searchParams.set("ids", uniqueIds.join(","));
  } else {
    dest.searchParams.delete("ids");
  }
  dest.pathname = "/practice";
  dest.hash = "";
  return NextResponse.redirect(dest, 308);
}

export const config = {
  matcher: "/practice",
};

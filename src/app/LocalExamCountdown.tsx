"use client";

import { useEffect, useState } from "react";

/** Start of the ACS 2027 Local Exam window, America/New_York. */
const LOCAL_EXAM_START = new Date("2027-02-27T00:00:00-05:00");

function daysUntil(target: Date, now: Date): number {
  const ms = target.getTime() - now.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

export function LocalExamCountdown() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    setDays(daysUntil(LOCAL_EXAM_START, new Date()));
  }, []);

  if (days === null) {
    return (
      <div className="flex items-baseline justify-between gap-4 py-3">
        <dt className="text-ui-meta text-muted-foreground">Until Local Exam window</dt>
        <dd className="font-mono text-sm tabular-nums text-foreground">Feb 27, 2027</dd>
      </div>
    );
  }

  if (days > 0) {
    return (
      <div className="flex items-baseline justify-between gap-4 py-3">
        <dt className="text-ui-meta text-muted-foreground">Until Local Exam window</dt>
        <dd className="font-mono text-sm tabular-nums text-foreground">
          {days} day{days === 1 ? "" : "s"}
        </dd>
      </div>
    );
  }

  if (days > -6) {
    return (
      <div className="flex items-baseline justify-between gap-4 py-3">
        <dt className="text-ui-meta text-muted-foreground">Local Exam window</dt>
        <dd className="font-mono text-sm tabular-nums text-foreground">Open now</dd>
      </div>
    );
  }

  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className="text-ui-meta text-muted-foreground">Local Exam window</dt>
      <dd className="font-mono text-sm tabular-nums text-foreground">Feb 27 – Mar 2</dd>
    </div>
  );
}

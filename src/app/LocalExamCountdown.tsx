"use client";

import Link from "next/link";
import { CalendarDays, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

export function LocalExamCountdown() {
  const [label, setLabel] = useState("2027 exam dates");
  useEffect(() => {
    const now = new Date();
    const start = new Date(2027, 1, 27).getTime();
    const days = Math.ceil((start - now.getTime()) / 86400000);
    if (days > 0) setLabel(days + (days === 1 ? " day" : " days") + " until the Local Exam window");
    else if (now.getTime() < new Date(2027, 2, 3).getTime()) setLabel("Local Exam window open");
    else if (now.getTime() < new Date(2027, 3, 19).getTime())
      setLabel("National Exam · April 16–18");
  }, []);

  return (
    <Link href="/usnco-2027" className="exam-notice">
      <CalendarDays size={15} aria-hidden />
      {label}
      <ChevronRight size={14} aria-hidden />
    </Link>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

/** เล่นจุดวิ่งตามเส้นหนึ่งรอบเมื่อแผนภาพเลื่อนเข้าจอ และกดเล่นซ้ำได้ (animation อยู่ใน globals.css) */
export function DiagramPlay({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRun(1);
        seen.disconnect();
      },
      { threshold: 0.4 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {/* key ใหม่ = เริ่ม animation ใหม่ */}
      <div key={run} data-run={run > 0 || undefined}>
        {children}
      </div>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="mt-2 text-sm text-muted underline-offset-4 hover:text-accent hover:underline motion-reduce:hidden"
      >
        {label}
      </button>
    </div>
  );
}

"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/content/profile";

/**
 * สลับภาษาโดยอยู่หน้าเดิม
 * <a> ไม่ใช่ <Link>: [lang] คือ root layout — client navigation ต้อง re-render <html>/<head> ทั้งก้อน
 * (script ใน head ไม่รันซ้ำ + scroll-smooth เลื่อนค้าง) ทำให้ดูเหมือนกดไม่ติด; หน้าเป็น static โหลดเต็มหน้าก็เร็ว
 */
export function LangSwitch({ to, label, children }: { to: Locale; label: string; children: string }) {
  const path = usePathname().split("/").slice(2).join("/");
  // หน้า resume มีเฉพาะภาษาอังกฤษ จึงกลับไปหน้าแรกแทน
  const rest = path === "resume" ? "" : path;
  return (
    <a
      href={rest ? `/${to}/${rest}` : `/${to}`}
      hrefLang={to}
      // คงตำแหน่งเดิม เช่น /th#contact ไป /en#contact
      onClick={(e) => {
        e.currentTarget.hash = location.hash;
      }}
      aria-label={label}
      className="shrink-0 rounded-full border border-border px-3 py-1 text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}

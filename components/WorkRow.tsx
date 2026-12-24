import Link from "next/link";
import type { Locale } from "@/content/profile";
import { systems } from "@/content/systems";
import type { WorkItem } from "@/content/work";

/** หนึ่งบรรทัดต่อระบบ ใช้ทั้งหน้าแรกและหน้า /work */
export function WorkRow({ item, lang }: { item: WorkItem; lang: Locale }) {
  const system = systems.find((s) => s.slug === item.slug);
  if (!system) return null;
  return (
    // id เดิมของแต่ละระบบ ลิงก์เก่าแบบ /work#rpa ยังมาถูกแถว
    <li id={item.slug} className="scroll-mt-28">
      <Link
        href={`/${lang}/work/${item.slug}`}
        className="group grid gap-x-6 gap-y-0.5 py-3.5 sm:grid-cols-[13rem_1fr_auto]"
      >
        <span className="font-medium group-hover:text-accent">{system.name}</span>
        <span className="text-muted">{item.line[lang]}</span>
        <span aria-hidden className="hidden text-muted group-hover:text-accent sm:block">
          →
        </span>
      </Link>
    </li>
  );
}

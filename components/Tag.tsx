import { profile } from "@/content/profile";

const CORE = new Set<string>(profile.coreSkills);

export function Tag({ children }: { children: string }) {
  // แกนหลักเด่นกว่าตัวอื่น ไม่งั้น 40+ chip น้ำหนักเท่ากันหมด จนกวาดตาแล้วจับไม่ได้ว่าถนัดอะไร
  const core = CORE.has(children);
  return (
    <li
      className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${
        core ? "border-accent/60 text-fg" : "border-border text-muted"
      }`}
    >
      {children}
    </li>
  );
}

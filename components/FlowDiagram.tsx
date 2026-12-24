import type { Locale } from "@/content/profile";
import type { Flow } from "@/content/systems";
import { COL, Edge, H, Node, ROW, W } from "@/components/PipelineDiagram";

/** แนวตั้งบนมือถือ: สลับแกนของตาราง 4 × 2 เป็น 2 × 4 เส้นตรงจึงยังตรงเหมือนเดิม */
const TALL_ROW = [36, 160, 284, 408];

/** แผนภาพของแต่ละระบบ — กล่องและเส้นชุดเดียวกับ PipelineDiagram แต่รับตำแหน่งจากข้อมูล (ตาราง 4 × 2) */
export function FlowDiagram({ flow, lang, title }: { flow: Flow; lang: Locale; title: string }) {
  return (
    <div className="rounded-lg border border-border bg-bg">
      <Drawing flow={flow} lang={lang} title={title} className="mx-auto block max-w-[496px] md:hidden" tall />
      <Drawing flow={flow} lang={lang} title={title} className="hidden md:block" />
    </div>
  );
}

function Drawing({ flow, lang, title, className, tall }: { flow: Flow; lang: Locale; title: string; className: string; tall?: boolean }) {
  const arrow = tall ? "fd-arrow-tall" : "fd-arrow";
  const pos = ([c, r]: readonly [number, number]) => (tall ? { x: COL[r], y: TALL_ROW[c] } : { x: COL[c], y: ROW[r] });
  const all = flow.nodes.map((n) => pos(n.at));
  const viewW = Math.max(...all.map((p) => p.x)) + W + 24;
  const viewH = Math.max(...all.map((p) => p.y)) + H + 36;
  // จุดวิ่งทั้งแผนภาพจบภายใน 5 วินาที
  const step = Math.min(0.6, 4.8 / flow.edges.length);
  return (
    <svg viewBox={`0 0 ${viewW} ${viewH}`} width="100%" role="img" aria-label={title} className={className}>
      <desc>
        {flow.edges
          .map(({ from, to }) =>
            [from, to].map((at) => flow.nodes.find((n) => `${n.at}` === `${at}`)?.title[lang]).join(" → "),
          )
          .join(", ")}
      </desc>
      <defs>
        <marker id={arrow} viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto">
          <path d="M0,0 L10,5 L0,10 z" className="fill-muted" />
        </marker>
      </defs>
      {flow.edges.map(({ from, to, label, dashed }, i) => {
        const a = pos(from);
        const b = pos(to);
        const level = a.y === b.y;
        return (
          <Edge
            key={`${from}${to}`}
            from={level ? [a.x + (b.x > a.x ? W : 0), a.y + H / 2] : [a.x + W / 2, a.y + (b.y > a.y ? H : 0)]}
            to={level ? [b.x + (b.x > a.x ? 0 : W), b.y + H / 2] : [b.x + W / 2, b.y + (b.y > a.y ? 0 : H)]}
            label={label?.[lang]}
            dashed={dashed}
            arrow={arrow}
            delay={i * step}
            duration={step}
          />
        );
      })}
      {flow.nodes.map((n) => (
        <Node key={`${n.at}`} {...pos(n.at)} tag={n.tag} title={n.title[lang]} sub={n.sub[lang]} kind={n.kind} icon={n.icon} />
      ))}
    </svg>
  );
}

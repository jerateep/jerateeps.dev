import type { Locale } from "@/content/profile";
import type { Flow } from "@/content/systems";
import { COL, Edge, H, Node, ROW, W, cx, cy } from "@/components/PipelineDiagram";

const VIEW_W = COL[3] + W + 24;

/** แผนภาพของแต่ละระบบในหน้า /work — กล่องและเส้นชุดเดียวกับ PipelineDiagram แต่รับตำแหน่งจากข้อมูล (ตาราง 4 × 2) */
export function FlowDiagram({ flow, lang, title }: { flow: Flow; lang: Locale; title: string }) {
  const lastRow = flow.nodes.some((n) => n.at[1] === 1) ? 1 : 0;
  const viewH = ROW[lastRow] + H + 36;
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-bg">
      <svg viewBox={`0 0 ${VIEW_W} ${viewH}`} width="100%" role="img" aria-label={title} className="block min-w-[720px]">
        <desc>
          {flow.edges
            .map(({ from, to }) =>
              [from, to].map((at) => flow.nodes.find((n) => `${n.at}` === `${at}`)?.title[lang]).join(" → "),
            )
            .join(", ")}
        </desc>
        {/* id ซ้ำข้ามแผนภาพได้ เพราะทุกอันนิยามเหมือนกัน */}
        <defs>
          <marker id="pd-arrow" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="fill-muted" />
          </marker>
        </defs>
        {flow.edges.map(({ from: [c1, r1], to: [c2, r2], label, dashed }) => {
          const sameRow = r1 === r2;
          const right = c2 > c1;
          const down = r2 > r1;
          return (
            <Edge
              key={`${c1}${r1}${c2}${r2}`}
              from={sameRow ? [COL[c1] + (right ? W : 0), cy(r1)] : [cx(c1), ROW[r1] + (down ? H : 0)]}
              to={sameRow ? [COL[c2] + (right ? 0 : W), cy(r2)] : [cx(c2), ROW[r2] + (down ? 0 : H)]}
              label={label?.[lang]}
              dashed={dashed}
            />
          );
        })}
        {flow.nodes.map((n) => (
          <Node key={`${n.at}`} c={n.at[0]} r={n.at[1]} tag={n.tag} title={n.title[lang]} sub={n.sub[lang]} kind={n.kind} icon={n.icon} />
        ))}
      </svg>
    </div>
  );
}

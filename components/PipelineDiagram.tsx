import type { L, Locale } from "@/content/profile";

/**
 * แผนภาพ pipeline ออกเอกสาร — SVG เขียนเอง ตามหลักของ skill diagram-design
 *
 * ทำไมไม่ใช้ mermaid: ฝั่ง client กินบันเดิลระดับ MB และ render หลังหน้าโหลด
 * และเขียน SVG เองแปลว่าคุมได้ 100% ว่ามี label อะไรโผล่บ้าง
 *
 * กติกาที่ต้องรักษา (มาจาก diagram-design):
 * - ไม่เกิน 9 กล่อง 12 เส้น — เกินแปลว่าควรแยกเป็นสองภาพ
 * - เส้นตรงแนวนอน/แนวตั้งเท่านั้น ไม่มีเส้นเฉียงหรือโค้ง จึงวางกล่องเป็นตาราง 2 แถว 5 คอลัมน์
 * - สีเน้นไม่เกิน 2 จุด (ตัวแปลง + เส้น "แปลงครั้งเดียว") — จุดขายของระบบคือ parse ครั้งเดียว
 * - ป้ายบนเส้นมีพื้นทึบ และเว้นห่างจากเส้น 8px ไม่ทับเส้น
 * - วาดเส้นก่อนกล่อง กล่องจึงอยู่บนสุด
 *
 * ⚠️ ข้อความทุกตัวมาจาก content/profile.ts และต้องเป็นชื่อเชิงหน้าที่เท่านั้น
 * ห้ามชื่อเครื่อง พอร์ต path ชื่อตาราง หรือชื่อระบบของคู่ค้า
 * แก้ข้อความแล้วให้รัน npm run check:diagram (ค่าขนาดด้านล่างต้องตรงกับสคริปต์นั้น)
 */

type Dict = Record<string, L>;

export const W = 176; // ความกว้างกล่อง
export const H = 72;
export const COL = [24, 296, 568, 840, 1112]; // ห่างกัน 272 → ช่องระหว่างกล่อง 96 พอสำหรับป้าย ~10 ตัวอักษร
export const ROW = [36, 200];
/** จอแคบ: สลับแกนของตาราง คอลัมน์กลายเป็นแถว เส้นตรงจึงยังตรงเหมือนเดิม */
export const TALL_ROW = [36, 160, 284, 408, 532];

const LABEL_PX = 12.5;
const GAP = 8; // ระยะห่างป้ายจากเส้น

type XY = { x: number; y: number };

/** จุดเริ่มและจุดจบของเส้น จากขอบกล่อง a ไปขอบกล่อง b (อยู่แถวหรือคอลัมน์เดียวกัน) */
export function between(a: XY, b: XY): { from: [number, number]; to: [number, number] } {
  if (a.y === b.y) {
    const y = a.y + H / 2;
    return b.x > a.x ? { from: [a.x + W, y], to: [b.x, y] } : { from: [a.x, y], to: [b.x + W, y] };
  }
  const x = a.x + W / 2;
  return b.y > a.y ? { from: [x, a.y + H], to: [x, b.y] } : { from: [x, a.y], to: [x, b.y + H] };
}

/** ประมาณความกว้างป้าย — สระบน/ล่างของไทยไม่กินที่ */
function labelWidth(text: string) {
  let n = 0;
  for (const ch of text) if (!/[ัิ-ฺ็-๎]/.test(ch)) n++;
  return n * LABEL_PX * 0.62 + 12;
}

/** วินาทีที่เส้นแรกวิ่งมาถึงกล่อง at (undefined = ไม่มีเส้นเข้า) */
export function arrival(edges: { to: readonly number[] }[], at: readonly number[], step: number) {
  const i = edges.findIndex((e) => `${e.to}` === `${at}`);
  return i < 0 ? undefined : (i + 1) * step;
}

export type Kind = "step" | "core" | "external" | "store";

/** โลโก้ผลิตภัณฑ์ที่ใช้ทั่วไป ไฟล์อยู่ใน public/icons (บางส่วนจาก simple-icons 12.4.0, CC0) — ห้ามใส่โลโก้บริษัทหรือคู่ค้า */
export type Icon =
  | "azure"
  | "dataverse"
  | "dotnet"
  | "kubernetes"
  | "mysql"
  | "nextjs"
  | "outlook"
  | "power-apps"
  | "power-automate"
  | "power-pages"
  | "python"
  | "rabbitmq"
  | "sap"
  | "sharepoint"
  | "sql-server"
  | "teams"
  | "webflow";

const ICON = 24;

export function Node({
  x,
  y,
  tag,
  title,
  sub,
  kind = "step",
  icon,
  lit,
}: {
  x: number;
  y: number;
  tag: string;
  title: string;
  sub: string;
  kind?: Kind;
  icon?: Icon;
  /** วินาทีที่จุดวิ่งมาถึงกล่องนี้ครั้งแรก ขอบกล่องจะสว่างแล้วจางกลับ */
  lit?: number;
}) {
  const box =
    kind === "core"
      ? "fill-accent-soft stroke-accent"
      : kind === "external"
        ? "fill-bg stroke-muted"
        : kind === "store"
          ? "fill-bg stroke-border"
          : "fill-surface stroke-border";
  const tagW = tag.length * 6.8 + 10;
  return (
    <g>
      {/* พื้นทึบรองก่อน ให้กล่องเส้นประยังบังเส้นเชื่อมที่ลอดใต้ */}
      <rect x={x} y={y} width={W} height={H} rx={6} className="fill-bg" />
      <rect
        x={x}
        y={y}
        width={W}
        height={H}
        rx={6}
        className={box}
        strokeWidth={kind === "core" ? 1.6 : 1.2}
        strokeDasharray={kind === "external" ? "5 4" : undefined}
      />
      <rect
        x={x + 12}
        y={y + 11}
        width={tagW}
        height={16}
        rx={2}
        className={kind === "core" ? "fill-accent" : "fill-border"}
      />
      <text
        x={x + 12 + tagW / 2}
        y={y + 23}
        textAnchor="middle"
        fontSize={11}
        fontFamily="var(--font-mono)"
        letterSpacing={0.6}
        className={kind === "core" ? "fill-bg" : "fill-fg"}
      >
        {tag}
      </text>
      {icon && <image href={`/icons/${icon}.svg`} x={x + W - 10 - ICON} y={y + 8} width={ICON} height={ICON} />}
      <text x={x + 12} y={y + 47} fontSize={17} fontWeight={600} className="fill-fg">
        {title}
      </text>
      <text x={x + 12} y={y + 63} fontSize={13} fontFamily="var(--font-mono)" className="fill-muted">
        {sub}
      </text>
      {lit !== undefined && (
        <rect x={x} y={y} width={W} height={H} rx={6} fill="none" strokeWidth={2.4} className="flow-lit stroke-accent" style={{ animationDelay: `${lit}s` }} />
      )}
    </g>
  );
}

/** ป้ายบนเส้น — พื้นทึบ เว้นจากเส้น GAP px (แนวนอน: อยู่เหนือเส้น · แนวตั้ง: อยู่ขวาของเส้น) */
function Label({ x, y, text, side, accent }: { x: number; y: number; text: string; side: "above" | "right"; accent?: boolean }) {
  const w = labelWidth(text);
  const h = 18;
  const rx = side === "above" ? x - w / 2 : x + GAP;
  const ry = side === "above" ? y - GAP - h : y - h / 2;
  return (
    <g>
      <rect x={rx} y={ry} width={w} height={h} rx={2} className="fill-bg" />
      <text
        x={rx + w / 2}
        y={ry + 13.5}
        textAnchor="middle"
        fontSize={LABEL_PX}
        fontFamily="var(--font-mono)"
        letterSpacing={0.5}
        className={accent ? "fill-accent" : "fill-muted"}
      >
        {text}
      </text>
    </g>
  );
}

/** เส้นตรงแนวนอนหรือแนวตั้งเท่านั้น */
export function Edge({
  from,
  to,
  label,
  accent,
  dashed,
  arrow = "pd-arrow",
  delay = 0,
  duration = 0.5,
}: {
  from: [number, number];
  to: [number, number];
  label?: string;
  accent?: boolean;
  dashed?: boolean;
  /** id ของหัวลูกศร — SVG ที่ถูกซ่อนให้ยืมหัวลูกศรไม่ได้ แต่ละแผนภาพจึงใช้ของตัวเอง */
  arrow?: string;
  /** จังหวะของจุดวิ่ง (วินาที) */
  delay?: number;
  duration?: number;
}) {
  const horizontal = from[1] === to[1];
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  return (
    <g>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        className={accent ? "stroke-accent" : "stroke-muted"}
        strokeWidth={accent ? 1.6 : 1.1}
        strokeDasharray={dashed ? "5 4" : undefined}
        markerEnd={`url(#${arrow}${accent ? "-accent" : ""})`}
      />
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        pathLength={1}
        className="flow-dot stroke-accent"
        style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
      />
      {!label ? null : horizontal ? (
        <Label x={mx} y={my} text={label} side="above" accent={accent} />
      ) : (
        <Label x={mx} y={my} text={label} side="right" accent={accent} />
      )}
    </g>
  );
}

/** ตำแหน่งบนตาราง [คอลัมน์, แถว] */
type At = readonly [number, number];

const NODES: { at: At; tag: string; key: string; kind?: Kind; icon?: Icon }[] = [
  { at: [0, 0], tag: "USER", key: "user" },
  { at: [1, 0], tag: "WEB", key: "portal" },
  { at: [2, 0], tag: "QUEUE", key: "queue", icon: "rabbitmq" },
  { at: [3, 0], tag: "RPA", key: "robot", icon: "power-automate" },
  { at: [4, 0], tag: "ERP", key: "erp", kind: "external", icon: "sap" },
  { at: [3, 1], tag: "PARSE", key: "parser", kind: "core", icon: "python" },
  { at: [2, 1], tag: "DB", key: "store", kind: "store", icon: "sql-server" },
  { at: [1, 1], tag: "RENDER", key: "render" },
  { at: [0, 1], tag: "EXT", key: "partner", kind: "external" },
];

/** เรียงตามลำดับการทำงาน จุดวิ่งเล่นตามลำดับนี้ */
const EDGES: { from: At; to: At; key: string; accent?: boolean; dashed?: boolean }[] = [
  { from: [0, 0], to: [1, 0], key: "eSubmit" },
  { from: [1, 0], to: [2, 0], key: "eEnqueue" },
  { from: [2, 0], to: [3, 0], key: "eTrigger" },
  { from: [3, 0], to: [4, 0], key: "ePull", dashed: true },
  { from: [3, 0], to: [3, 1], key: "eHandoff" },
  { from: [3, 1], to: [2, 1], key: "eParse", accent: true },
  { from: [2, 1], to: [1, 1], key: "eLoad" },
  { from: [1, 1], to: [0, 1], key: "eUpload", dashed: true },
  { from: [1, 1], to: [1, 0], key: "ePreview" },
];

/** แผนภาพของ SAP Document — แนวนอนบนจอกว้าง แนวตั้งบนจอแคบ จึงไม่ต้องเลื่อนข้าง */
export function PipelineDiagram({ t, lang, title }: { t: Dict; lang: Locale; title: string }) {
  return (
    // 5 คอลัมน์ กว้างกว่าแผนภาพอื่น จึงขยายเลยขอบเนื้อหาให้ตัวอักษรใกล้เคียงกัน
    <div className="rounded-lg border border-border bg-bg xl:-mx-24">
      <Drawing t={t} lang={lang} title={title} className="mx-auto block max-w-[496px] lg:hidden" tall />
      <Drawing t={t} lang={lang} title={title} className="hidden lg:block" />
    </div>
  );
}

function Drawing({ t, lang, title, className, tall }: { t: Dict; lang: Locale; title: string; className: string; tall?: boolean }) {
  const s = (key: string) => t[key]?.[lang] ?? "";
  const arrow = tall ? "pd-arrow-tall" : "pd-arrow";
  const pos = ([c, r]: At) => (tall ? { x: COL[r], y: TALL_ROW[c] } : { x: COL[c], y: ROW[r] });
  const legendY = tall ? TALL_ROW[4] + H + 28 : 304;
  const viewW = tall ? COL[1] + W + 24 : COL[4] + W + 24;
  const viewH = legendY + (tall ? 98 : 48);

  const legend: { kind: Kind | "flow" | "call"; label: string }[] = [
    { kind: "step", label: s("lgStep") },
    { kind: "core", label: s("lgCore") },
    { kind: "external", label: s("lgExternal") },
    { kind: "flow", label: s("lgFlow") },
    { kind: "call", label: s("lgCall") },
  ];

  return (
    <svg
      viewBox={tall ? `14 24 ${viewW - 28} ${viewH - 24}` : `0 0 ${viewW} ${viewH}`}
      width="100%"
      role="img"
      aria-label={title}
      className={className}
    >
      <desc>
        {["user", "portal", "queue", "robot", "erp", "parser", "store", "render", "partner"].map(s).join(" → ")}
      </desc>
      <defs>
        {[arrow, `${arrow}-accent`].map((id) => (
          <marker key={id} id={id} viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className={id === arrow ? "fill-muted" : "fill-accent"} />
          </marker>
        ))}
      </defs>

      {/* เส้นก่อน กล่องจึงอยู่บนสุด */}
      {EDGES.map(({ from, to, key, accent, dashed }, i) => {
        const a = pos(from);
        const b = pos(to);
        return (
          <Edge key={key} {...between(a, b)} label={s(key)} accent={accent} dashed={dashed} arrow={arrow} delay={i * 0.5} />
        );
      })}
      {NODES.map((n) => (
        <Node key={n.key} {...pos(n.at)} tag={n.tag} title={s(n.key)} sub={s(`${n.key}Sub`)} kind={n.kind} icon={n.icon} lit={arrival(EDGES, n.at, 0.5)} />
      ))}

      {/* legend แถบล่าง ไม่ลอยในพื้นที่แผนภาพ */}
      <line x1={24} x2={viewW - 24} y1={legendY} y2={legendY} className="stroke-border" strokeWidth={1} />
      {legend.map((item, i) => {
        const x = tall ? COL[i % 2] : 24 + i * 220;
        const y = legendY + 24 + (tall ? Math.floor(i / 2) * 26 : 0);
        return (
          <g key={item.kind}>
            {item.kind === "flow" || item.kind === "call" ? (
              <line
                x1={x}
                x2={x + 28}
                y1={y}
                y2={y}
                className="stroke-muted"
                strokeWidth={1.1}
                strokeDasharray={item.kind === "call" ? "5 4" : undefined}
                markerEnd={`url(#${arrow})`}
              />
            ) : (
              <rect
                x={x}
                y={y - 7}
                width={28}
                height={14}
                rx={3}
                className={
                  item.kind === "core"
                    ? "fill-accent-soft stroke-accent"
                    : item.kind === "external"
                      ? "fill-bg stroke-muted"
                      : "fill-surface stroke-border"
                }
                strokeWidth={1.2}
                strokeDasharray={item.kind === "external" ? "5 4" : undefined}
              />
            )}
            <text x={x + 38} y={y + 5} fontSize={13.5} className="fill-muted">
              {item.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

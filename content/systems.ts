import type { Icon } from "../components/PipelineDiagram";
import type { L } from "./profile";

/**
 * เนื้อหาหน้า /work — ภาพหน้าจอและแผนภาพ จัดกลุ่มตามระบบ
 *
 * ⚠️ ชื่อระบบเปิดเผยได้ แต่ห้ามชื่อเครื่อง host ตาราง หรือ object ของ SAP
 * ⚠️ ตัวตรวจ content อ่านได้แค่ข้อความ อ่านในภาพไม่ได้ — ภาพใหม่ใน public/work ต้องเปิดดูด้วยตาก่อน commit
 *    ปิดข้อมูลด้วยสีทึบเท่านั้น ห้าม blur/pixelate เพราะกู้กลับได้
 */
type Point = readonly [col: 0 | 1 | 2 | 3, row: 0 | 1];

export type Flow = {
  nodes: { at: Point; tag: string; title: L; sub: L; kind?: "core" | "external" | "store"; icon?: Icon }[];
  /** เส้นตรงแนวนอนหรือแนวตั้งเท่านั้น เรียงตามลำดับการทำงาน เพราะจุดวิ่งเล่นตามลำดับนี้ */
  edges: { from: Point; to: Point; label?: L; dashed?: boolean }[];
};

export type System = {
  slug: string;
  name: string;
  summary: L;
  /** ลิงก์สาธารณะเท่านั้น */
  link?: string;
  /** เทคโนโลยีที่ใช้จริงในระบบ — ตรวจกับโค้ดหรือ flow ก่อนใส่ */
  stack: string[];
  notes?: L[];
  /** ตาราง "ใช้ทำอะไรบ้าง" */
  uses?: { name: L; text: L }[];
  /** ไฟล์ใน public/work ; wide = กินเต็มแถว */
  shots?: { file: string; width: number; height: number; caption: L; wide?: boolean }[];
  /** แผนภาพละเอียดเป็นไฟล์ภาพ รูปแบบเดียวกับ shots */
  drawings?: System["shots"];
  diagram?: Flow;
  /** แสดงกราฟของคลังความรู้ (content/graph.json) */
  vaultGraph?: boolean;
  /** ใช้แผนภาพ pipeline ของผลงานนี้ใน profile.ts แทน diagram */
  pipelineOf?: string;
};

const same = (text: string): L => ({ th: text, en: text });

export const systems: System[] = [
  {
    slug: "rpa",
    name: "RPA Portal",
    summary: {
      th: "ระบบกลางสำหรับสั่งและติดตามงาน robot ผู้ใช้ส่งงานจากเว็บ ระบบเข้าคิวให้ robot ทำใน SAP แล้วนำเอกสารที่ได้กลับมาตรวจ แก้ไข และส่งอีเมลถึงลูกค้า",
      en: "The central place to run and follow robot jobs. Staff submit work on the web, the portal queues it for a robot working in SAP, and the resulting documents come back to be checked, corrected and emailed to customers.",
    },
    stack: ["ASP.NET Core", "SQL Server", "Dapper", "RabbitMQ", "Hangfire", "Power Automate Desktop", "UiPath", "SAP GUI Scripting", "Python", "JasperReports", "Docker"],
    notes: [
      { th: "งานที่รันอยู่ในระบบ ได้แก่ ใบแจ้งหนี้ ใบลดหนี้ ใบเสร็จ หนังสือรับรองหักภาษี ณ ที่จ่าย อัตราแลกเปลี่ยน ราคาน้ำมัน และการพิมพ์เอกสารเบิกค่าใช้จ่าย", en: "Jobs include invoices, credit notes, receipts, withholding tax certificates, exchange rates, fuel prices and expense documents." },
      { th: "Robot แต่ละเครื่องมีคิว RabbitMQ ของตัวเองและทำทีละงาน งานที่ล้มเหลวจะกลับเข้าคิว", en: "Each robot machine has its own RabbitMQ queue and takes one job at a time. A failed job goes back to the queue." },
      { th: "งานตามเวลาใช้ Hangfire ส่วนงานที่คนสั่งใช้ฟอร์มที่กำหนดช่องกรอกได้จากค่าตั้ง โดยไม่ต้องเขียนหน้าใหม่", en: "Hangfire runs the scheduled jobs. Forms for submitted jobs are built from configuration, so a new job type needs no new page." },
      { th: "ตัว robot เดิมใช้ UiPath แล้วย้ายมาเป็น Power Automate Desktop โดยผู้ใช้ยังสั่งงานจากเว็บเดิม", en: "The robots moved from UiPath to Power Automate Desktop while staff kept using the same portal." },
    ],
    shots: [
      { file: "rpa-queue.webp", width: 1600, height: 1012, caption: { th: "คิวงานและสถานะของแต่ละ batch", en: "Job queue with the status of each batch" } },
      { file: "rpa-create.webp", width: 1600, height: 748, caption: { th: "สั่งงานใหม่เป็นช่วงเลขเอกสาร ช่องกรอกมาจากค่าตั้งของงาน", en: "Submitting document ranges, with fields built from the job's configuration" } },
      { file: "rpa-programs.webp", width: 1600, height: 870, caption: { th: "รายการงานทั้งหมด แยกงานตามเวลากับงานที่คนสั่ง", en: "All jobs, both scheduled and submitted by staff" } },
      { file: "rpa-servers.webp", width: 1600, height: 515, caption: { th: "เครื่อง robot งานที่กำลังทำ และจำนวนคิว", en: "Robot machines, their current job and queue length" } },
      { file: "rpa-email.webp", width: 1600, height: 1012, caption: { th: "เลือกเอกสารที่จะส่ง จัดกลุ่มตามลูกค้า", en: "Choosing documents to send, grouped by customer" } },
      { file: "rpa-email-review.webp", width: 1600, height: 1012, caption: { th: "ตรวจอีเมลของลูกค้าแต่ละรายก่อนส่ง", en: "Reviewing each customer's email before it goes out" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "WEB", title: same("RPA Portal"), sub: same("ASP.NET Core"), kind: "core", icon: "dotnet" },
        { at: [1, 0], tag: "QUEUE", title: same("RabbitMQ"), sub: { th: "คิวต่อ robot", en: "queue per robot" }, icon: "rabbitmq" },
        { at: [2, 0], tag: "ROBOT", title: same("Robot"), sub: same("PA Desktop"), icon: "power-automate" },
        { at: [3, 0], tag: "ERP", title: same("SAP"), sub: same("GUI Scripting"), kind: "external", icon: "sap" },
        { at: [0, 1], tag: "MAIL", title: same("MailCenter"), sub: { th: "ส่งให้ลูกค้า", en: "to customers" } },
        { at: [1, 1], tag: "TIMER", title: same("Hangfire"), sub: { th: "งานตามเวลา", en: "scheduled jobs" } },
        { at: [2, 1], tag: "DOC", title: { th: "สร้างเอกสาร", en: "Documents" }, sub: same("Python, Jasper"), icon: "python" },
        { at: [3, 1], tag: "DB", title: { th: "ข้อมูลเอกสาร", en: "Document data" }, sub: same("SQL Server"), kind: "store", icon: "sql-server" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("SUBMIT") },
        { from: [1, 1], to: [1, 0], label: same("SCHEDULE") },
        { from: [1, 0], to: [2, 0], label: same("ONE JOB") },
        { from: [2, 0], to: [3, 0], label: same("RUN") },
        { from: [2, 0], to: [2, 1], label: same("TEXT") },
        { from: [2, 1], to: [3, 1], label: same("STORE") },
        { from: [0, 0], to: [0, 1], label: same("EMAIL") },
      ],
    },
  },
  {
    slug: "sap-document",
    name: "SAP Document",
    summary: {
      th: "Pipeline ออกใบแจ้งหนี้ ใบลดหนี้ และใบเสร็จจาก SAP อัตโนมัติ ตั้งแต่ robot ดึงข้อมูลจนถึงส่งเข้าระบบ billing ของคู่ค้า",
      en: "Automated invoices, credit notes and receipts from SAP, from the robot that retrieves the data to delivery into partner billing systems.",
    },
    stack: ["Python", ".NET", "JasperReports", "RabbitMQ", "SQL Server", "Docker", "Power Automate Desktop", "SAP"],
    shots: [
      { file: "sapdoc-output.webp", width: 2200, height: 1040, wide: true, caption: { th: "ใบแจ้งหนี้ ใบลดหนี้ และใบเสร็จที่ render จาก template JasperReports ของระบบ", en: "Invoice, credit note and receipt rendered from the system's JasperReports templates" } },
      { file: "sapdoc-list.webp", width: 1600, height: 819, caption: { th: "รายการเอกสารที่ดึงจาก SAP และสถานะไฟล์ PDF", en: "Documents retrieved from SAP and the state of each PDF" } },
      { file: "sapdoc-edit.webp", width: 1600, height: 1699, caption: { th: "แก้ข้อมูลในเอกสาร แล้วดู PDF ก่อนบันทึก", en: "Correcting a document and previewing the PDF before saving" } },
    ],
    pipelineOf: "sap-doc-pipeline",
  },
  {
    slug: "ai-development",
    name: "AI in Development",
    summary: {
      th: "วิธีที่ใช้ Claude Code ทำงานทุกวัน ความรู้ของแต่ละระบบอยู่ใน Obsidian งานที่ทำซ้ำเขียนเป็น skill และมี hook คอยส่งความรู้ให้ตอนเริ่ม ตรวจงานก่อน commit กับ push และเตือนให้จดสิ่งที่เจอกลับเข้าคลัง",
      en: "How I work with Claude Code day to day. Knowledge about each system lives in Obsidian, and repeated work is written as skills. Hooks hand over that knowledge at the start, check the work before commit and push, and prompt for new findings to be written back.",
    },
    stack: ["Claude Code", "Obsidian", "Hooks", "Skills", "Subagents", "MCP", "Python", "PowerShell", "Ollama", "Git"],
    uses: [
      { name: { th: "หา bug", en: "Finding bugs" }, text: { th: "ไล่จากอาการไปหาต้นเหตุผ่านโค้ด log และฐานข้อมูล เช่น เว็บที่ใช้เวลากว่าหนึ่งนาทีกว่าจะเปิดติด หรือเลขอ้างอิงที่หายไปเพราะโค้ดลบแล้วสร้างแถวใหม่", en: "Tracing a symptom to its cause through code, logs and data, such as a web app that took over a minute to start, or reference numbers lost because code deleted and re-created rows" } },
      { name: { th: "ServiceNow", en: "ServiceNow" }, text: { th: "ร่างเอกสาร change จากสิ่งที่แก้จริง แล้วเปิดเป็น draft ให้คนตรวจ", en: "Drafting change records from what was actually changed, then opening them for a person to review" } },
      { name: { th: "อ่านระบบเก่า", en: "Reading legacy systems" }, text: { th: "ไล่โค้ดและฐานข้อมูลของระบบที่ไม่มีเอกสาร แล้วเขียนเป็นคู่มือส่งต่อ", en: "Working through the code and database of undocumented systems and writing handover manuals" } },
      { name: { th: "พัฒนาและย้ายระบบ", en: "Building and migrating" }, text: { th: "วางแผน เขียนโค้ด และ build ให้ผ่าน เช่น Crisis Response กับ Key Initiative Update ที่เปลี่ยนจาก Power Apps มาเป็นเว็บ", en: "Planning, writing code and getting the build to pass, as with Crisis Response and Key Initiative Update, which moved from Power Apps to the web" } },
      { name: { th: "ทดสอบและ review", en: "Testing and review" }, text: { th: "เปิด browser ไล่หน้าจอจริงพร้อมเก็บภาพ และตรวจความปลอดภัยของโค้ดก่อน push", en: "Walking through real screens in a browser with screenshots, and reviewing code security before a push" } },
      { name: { th: "ฐานข้อมูล", en: "Databases" }, text: { th: "หาว่าข้อมูลผิดที่ขั้นไหน ไล่สายอนุมัติของเอกสาร และเขียนสคริปต์แก้ข้อมูลให้คนตรวจก่อนรัน", en: "Finding where data went wrong, following a document's approval line and writing repair scripts for a person to check before running" } },
      { name: { th: "SAP", en: "SAP" }, text: { th: "ตรวจไฟล์ก่อนโหลดเข้า LSMW หาสาเหตุเมื่อ post เอกสารไม่ผ่าน และแปลงเอกสารที่พิมพ์จาก SAP เป็นข้อมูล", en: "Checking files before an LSMW load, finding why a document will not post, and turning SAP print output into data" } },
      { name: { th: "Power Automate", en: "Power Automate" }, text: { th: "เปิดดู flow และผลการรันผ่าน MCP หาจุดที่พัง แล้วแก้ action", en: "Reading flows and run results over MCP, finding the step that failed and correcting it" } },
      { name: { th: "เว็บบริษัท", en: "Company website" }, text: { th: "ย้ายเนื้อหา แก้หน้าเว็บ และตรวจ SEO บน Webflow ผ่าน MCP", en: "Moving content, editing pages and checking SEO on Webflow over MCP" } },
      { name: { th: "เอกสารและสรุปงาน", en: "Documents and summaries" }, text: { th: "ทำสไลด์ คู่มือ และ diagram รวมถึงสรุปงานรายสัปดาห์จาก commit", en: "Preparing slides, manuals and diagrams, and summarising the week from commits" } },
    ],
    notes: [
      { th: "เริ่มงาน: hook รันสคริปต์ Python อ่านคลังใน Obsidian แล้วส่งรายชื่อโน้ตของระบบนั้น กติกาที่เคยตกลงไว้ และงานที่ค้างจากรอบก่อนให้ Claude", en: "Starting: a hook runs a Python script over the Obsidian vault and gives Claude the notes for that system, the rules agreed earlier and anything left unfinished last time." },
      { th: "ความรู้: โน้ตแยกโฟลเดอร์ตามระบบ เก็บเหตุผลของการออกแบบ ปัญหาที่เคยเจอ และเรื่องที่โค้ดกับ git ไม่ได้บอก", en: "Knowledge: notes sit in one folder per system and keep design reasons, past problems and whatever the code and git history do not show." },
      { th: "Skill: งานอย่าง deploy ทดสอบหน้าเว็บ เขียนเอกสาร change และเตรียมไฟล์ SAP LSMW เขียนเป็นขั้นตอนไว้ Claude หยิบมาใช้เมื่อเจองานแบบนั้น", en: "Skills: deploying, testing web pages, writing change records and preparing SAP LSMW files are written as steps that Claude picks up when that kind of work comes along." },
      { th: "Agent: แยกงานให้ตัวที่มีหน้าที่เฉพาะ เช่น สำรวจฐานข้อมูล เขียนคู่มือ ตรวจความปลอดภัย และชุด 6 บทบาทสำหรับอ่านโค้ด ASP.NET Web Forms กับ Oracle ของ EDI", en: "Agents: separate roles survey databases, write manuals and review security, and a set of six reads the ASP.NET Web Forms and Oracle code behind EDI." },
      { th: "ด่านตรวจ: hook ถามก่อน commit ถ้าเจอรหัสผ่านในโค้ด ไม่ให้ push ขึ้น GitHub จนกว่า agent จะตรวจความปลอดภัยผ่าน และทักเมื่อโค้ดที่เพิ่มเข้ามาซ่อน error แทนที่จะแก้", en: "Checks: a hook asks before a commit that seems to contain a password, blocks a push to GitHub until an agent has passed the security review, and speaks up when new code hides an error instead of fixing it." },
      { th: "หลังจบงาน: ทุก commit มีการเตือนให้จดสิ่งที่เจอลงคลัง ส่วนสรุปรายสัปดาห์ใช้โมเดลที่รันในเครื่องผ่าน Ollama", en: "Afterwards: each commit comes with a reminder to note what was learned, and the weekly summary is written by a model running locally through Ollama." },
    ],
    shots: [
      { file: "ai-hooks.webp", width: 1600, height: 600, caption: { th: "Hook ตอบกลับเมื่อเจอรหัสผ่านใน commit, push ที่ยังไม่ผ่านการตรวจ และ catch ที่ว่างเปล่า", en: "Hooks responding to a password in a commit, a push that has not been reviewed and an empty catch" } },
    ],
    vaultGraph: true,
    diagram: {
      nodes: [
        { at: [0, 0], tag: "DEV", title: { th: "นักพัฒนา", en: "Developer" }, sub: { th: "สั่งงาน, ตัดสินใจ", en: "asks, decides" } },
        { at: [1, 0], tag: "AI", title: same("Claude Code"), sub: { th: "แก้โค้ด, ใช้ agent", en: "edits, runs agents" }, kind: "core" },
        { at: [2, 0], tag: "HOOK", title: { th: "ด่านตรวจ", en: "Checks" }, sub: same("secret, security") },
        { at: [3, 0], tag: "GIT", title: same("Commit, push"), sub: { th: "เมื่อผ่านแล้ว", en: "once passed" } },
        { at: [0, 1], tag: "SKILL", title: same("Skills"), sub: { th: "ขั้นตอนงานซ้ำ", en: "repeatable steps" } },
        { at: [1, 1], tag: "HOOK", title: { th: "เริ่ม session", en: "Session start" }, sub: { th: "รวมสิ่งที่ต้องรู้", en: "gathers context" } },
        { at: [2, 1], tag: "KNOW", title: same("Obsidian"), sub: { th: "โน้ตรายระบบ", en: "notes per system" }, kind: "store" },
        { at: [3, 1], tag: "NOTE", title: { th: "สิ่งที่เจอ", en: "Findings" }, sub: { th: "เหตุผล, กับดัก", en: "reasons, pitfalls" } },
      ],
      edges: [
        { from: [2, 1], to: [1, 1], label: same("READ") },
        { from: [0, 1], to: [1, 1], label: same("LIST") },
        { from: [1, 1], to: [1, 0], label: same("CONTEXT") },
        { from: [0, 0], to: [1, 0], label: same("TASK") },
        { from: [1, 0], to: [2, 0], label: same("CHANGE") },
        { from: [2, 0], to: [3, 0], label: same("PASS") },
        { from: [3, 0], to: [3, 1], label: same("LEARN") },
        { from: [3, 1], to: [2, 1], label: same("SAVE") },
      ],
    },
  },
  {
    slug: "servicenow-change",
    name: "ServiceNow Change",
    summary: {
      th: "ให้ AI ร่างเอกสาร change จากโค้ดที่แก้จริง แล้วเปิดเป็น draft ใน ServiceNow ผ่าน API กลาง คนเป็นผู้ตรวจและส่งเองทุกฉบับ",
      en: "AI drafts a change record from the code that was actually changed and opens it in ServiceNow through a shared API. A person reviews and submits every one.",
    },
    stack: ["Claude Code", "Skills", "ServiceNow API", ".NET 8", "Docker", "GitLab CI"],
    notes: [
      { th: "Skill อ่าน git diff แล้วเขียนรายการไฟล์ สคริปต์ฐานข้อมูล แผนขึ้นระบบ แผนถอยกลับ และแผนทดสอบ", en: "A skill reads the git diff and writes the file list, database scripts, and the implementation, backout and test plans." },
      { th: "ก่อนเปิดเอกสารจะไล่ checklist ถ้าข้อมูลยังไม่ครบจะหยุดถามแทนการเดา", en: "It goes through a checklist first, and stops to ask when something is missing instead of guessing." },
      { th: "API กลางเก็บบัญชี ServiceNow ไว้ฝั่ง server ผู้ใช้แต่ละคนมี key ของตัวเอง จึงแชร์ skill ให้ทีมได้โดยไม่ต้องแจกรหัสผ่าน", en: "The shared API keeps the ServiceNow account on the server and each person has their own key, so the skill can be shared without handing out a password." },
      { th: "ค้น change เดิม แก้ draft และแนบผลทดสอบได้จากที่เดียวกัน", en: "The same place can search earlier changes, edit a draft and attach test results." },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "CODE", title: same("Git diff"), sub: { th: "สิ่งที่แก้จริง", en: "what changed" } },
        { at: [1, 0], tag: "AI", title: same("Claude Code"), sub: { th: "ร่างตาม skill", en: "follows a skill" }, kind: "core" },
        { at: [2, 0], tag: "API", title: { th: "API กลาง", en: "Shared API" }, sub: same(".NET 8"), icon: "dotnet" },
        { at: [3, 0], tag: "ITSM", title: same("ServiceNow"), sub: { th: "change แบบ draft", en: "draft change" }, kind: "external" },
        { at: [1, 1], tag: "CHECK", title: same("Checklist"), sub: { th: "ข้อมูลครบหรือยัง", en: "anything missing" } },
        { at: [3, 1], tag: "PERSON", title: { th: "คนตรวจ", en: "Reviewer" }, sub: { th: "แก้และส่งเอง", en: "edits, submits" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("READ") },
        { from: [1, 1], to: [1, 0], label: same("CONFIRM") },
        { from: [1, 0], to: [2, 0], label: same("DRAFT") },
        { from: [2, 0], to: [3, 0], label: same("CREATE") },
        { from: [3, 0], to: [3, 1], label: same("REVIEW") },
      ],
    },
  },
  {
    slug: "backoffice-mcp",
    name: "Back-office MCP Server",
    summary: {
      th: "MCP server ที่ให้ AI ค้นโครงสร้างและอ่านข้อมูลจากฐานข้อมูลภายในได้โดยแก้ไขไม่ได้ ออกแบบเองและให้ Claude ช่วยเขียนโค้ด ตอนนี้อยู่ในขั้นทดลองใช้",
      en: "An MCP server that lets AI look up the structure of internal databases and read from them, without being able to change anything. I made it with Claude helping to write the code. It is at the pilot stage.",
    },
    stack: [".NET 10", "C#", "Model Context Protocol", "SQL Server", "ScriptDom", "SOAP", "xUnit", "Claude Code"],
    notes: [
      { th: "มี tool ให้ AI เรียก 7 ตัว สำหรับดูรายชื่อฐานข้อมูล ตาราง และ stored procedure อ่านโค้ด ค้นหาข้อความในโค้ด และ query ข้อมูล", en: "Seven tools let the AI list databases, tables and stored procedures, read and search their code, and run a query." },
      { th: "ตรวจ SQL ด้วย parser ก่อนส่งไปฐานข้อมูล รับเฉพาะ SELECT คำสั่งเดียว และจำกัดจำนวนแถว เวลา และจำนวน query ที่รันพร้อมกัน", en: "A parser checks each query first. Only a single SELECT is accepted, with limits on rows, time and queries running at once." },
      { th: "สิทธิ์แยกตามกลุ่ม tool ถ้าไม่ได้รับสิทธิ์จะมองไม่เห็น tool นั้น และทุกครั้งที่เรียกจะบันทึกว่าใครเรียกอะไร", en: "Permission is given per group of tools. Without it a tool is not even listed, and every call is logged with who made it." },
      { th: "แบบ HTTP ใช้ SSO กับสิทธิ์จาก IAM ชุดเดียวกับระบบอื่น ส่วนโครงแยกเป็น module เพื่อเพิ่มระบบอื่นภายหลังได้", en: "The HTTP version uses the same SSO and IAM permissions as other systems. The code is split into modules so more systems can be added later." },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "CLIENT", title: same("Claude Code"), sub: { th: "เรียก tool", en: "calls tools" } },
        { at: [1, 0], tag: "MCP", title: same("MCP server"), sub: same(".NET 10"), kind: "core", icon: "dotnet" },
        { at: [2, 0], tag: "GUARD", title: { th: "ตรวจ SQL", en: "SQL check" }, sub: { th: "SELECT เท่านั้น", en: "SELECT only" } },
        { at: [3, 0], tag: "DB", title: { th: "ข้อมูลภายใน", en: "Internal data" }, sub: { th: "อ่านอย่างเดียว", en: "read only" }, kind: "store", icon: "sql-server" },
        { at: [0, 1], tag: "ACCESS", title: same("SSO + IAM"), sub: { th: "key และสิทธิ์", en: "key, permissions" } },
        { at: [1, 1], tag: "LOG", title: same("Audit log"), sub: { th: "ใครเรียกอะไร", en: "who called what" }, kind: "store" },
      ],
      edges: [
        { from: [0, 1], to: [0, 0], label: same("KEY") },
        { from: [0, 0], to: [1, 0], label: same("MCP") },
        { from: [1, 0], to: [2, 0], label: same("QUERY") },
        { from: [2, 0], to: [3, 0], label: same("SELECT") },
        { from: [1, 0], to: [1, 1], label: same("RECORD") },
      ],
    },
  },
  {
    slug: "iam",
    name: "IAM",
    summary: {
      th: "ระบบกำหนดสิทธิ์เมนูของ back-office ให้สิทธิ์ผ่าน rule ตามโครงสร้างองค์กรแทนการ assign รายคน",
      en: "Menu permissions for the back-office systems, granted by org-structure rules instead of person by person.",
    },
    stack: [".NET 8", "Dapper", "SQL Server", "Next.js", "HeroUI"],
    shots: [
      { file: "iam-matrix.webp", width: 1600, height: 1000, caption: { th: "Report matrix ของ rule และเมนู ใช้ตอน audit สิทธิ์", en: "Rule-by-menu matrix, used in access audits" } },
      { file: "iam-rule.webp", width: 1600, height: 1000, caption: { th: "แก้เงื่อนไขของ rule และ permission group ที่ได้รับ", en: "Editing a rule's conditions and the groups it grants" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "HR", title: { th: "พนักงาน", en: "Employee" }, sub: { th: "สังกัด, ตำแหน่ง", en: "unit, position" } },
        { at: [1, 0], tag: "RULE", title: same("Rule"), sub: { th: "ต้องตรงทุกเงื่อนไข", en: "all must match" }, kind: "core" },
        { at: [2, 0], tag: "GROUP", title: same("Permission"), sub: { th: "กลุ่มเมนู", en: "menu groups" } },
        { at: [3, 0], tag: "APP", title: same("Back-office"), sub: { th: "เห็นเมนูตามสิทธิ์", en: "permitted menus" } },
        { at: [1, 1], tag: "REPORT", title: { th: "รายงาน audit", en: "Audit reports" }, sub: { th: "matrix, log", en: "matrix, log" } },
        { at: [2, 1], tag: "REVIEW", title: { th: "ทบทวนสิทธิ์", en: "Access review" }, sub: { th: "ตามรอบ", en: "periodic" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("MATCH") },
        { from: [1, 0], to: [2, 0], label: same("GRANT") },
        { from: [2, 0], to: [3, 0], label: same("SSO") },
        { from: [1, 0], to: [1, 1] },
        { from: [2, 0], to: [2, 1] },
      ],
    },
  },
  {
    slug: "sso",
    name: "SSO",
    summary: {
      th: "หน้า sign-in กลางของระบบ back-office ใช้บัญชี Microsoft Entra แล้วพาเข้าระบบปลายทางพร้อมสิทธิ์เมนูของแต่ละคน",
      en: "The shared sign-in for the back-office systems. It uses Microsoft Entra accounts and opens each system with that person's menu permissions.",
    },
    stack: [".NET 6", "Entity Framework Core", "Microsoft Entra ID", "Microsoft Graph", "SOAP", "SQL Server", "Power Automate", "Dataverse"],
    shots: [
      { file: "sso-login.webp", width: 1600, height: 706, caption: { th: "หน้า sign-in ก่อนเข้าระบบปลายทาง", en: "Sign-in page shown before the target system opens" } },
      { file: "sso-home.webp", width: 1600, height: 706, caption: { th: "หน้ารวมระบบที่เปิดใช้งานได้จากที่เดียว", en: "System launcher that opens every system from one place" } },
      { file: "flow-app-list.webp", width: 1008, height: 983, caption: { th: "Flow ที่หน้ารวมระบบเรียกผ่าน HTTP อ่านรายการระบบจาก Dataverse แล้วส่งกลับเป็น JSON", en: "The launcher calls this flow over HTTP. It reads the system list from Dataverse and returns JSON" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "USER", title: { th: "พนักงาน", en: "Employee" }, sub: { th: "บัญชีองค์กร", en: "work account" } },
        { at: [1, 0], tag: "WEB", title: { th: "หน้า sign-in", en: "Sign-in page" }, sub: { th: "ทางเข้าเดียว", en: "one entry point" } },
        { at: [2, 0], tag: "AUTH", title: same("Auth service"), sub: { th: "ตัวตนและ session", en: "identity, session" }, kind: "core" },
        { at: [3, 0], tag: "APP", title: same("Back-office"), sub: { th: "หลายระบบ", en: "many systems" } },
        { at: [1, 1], tag: "IDP", title: same("Entra ID"), sub: same("Microsoft 365"), kind: "external" },
        { at: [2, 1], tag: "RULE", title: { th: "กฎสิทธิ์", en: "Access rules" }, sub: { th: "จาก IAM", en: "from IAM" }, kind: "store" },
        { at: [3, 1], tag: "FLOW", title: { th: "รายการระบบ", en: "System list" }, sub: same("Power Automate"), icon: "power-automate" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("OPEN") },
        { from: [1, 0], to: [1, 1], label: same("SIGN IN"), dashed: true },
        { from: [1, 0], to: [2, 0], label: same("TOKEN") },
        { from: [2, 0], to: [2, 1], label: same("RULES") },
        { from: [2, 0], to: [3, 0], label: same("SESSION") },
        { from: [3, 1], to: [3, 0], label: same("LIST") },
      ],
    },
  },
  {
    slug: "memo-online",
    name: "Memo Online",
    summary: {
      th: "ระบบขออนุมัติงบประมาณ ตรวจงบคงเหลือตั้งแต่ตอนกรอก และสร้างสายอนุมัติให้อัตโนมัติ",
      en: "Budget requests and approval. It checks the remaining budget as the form is filled in and builds the approval line automatically.",
    },
    stack: [".NET 10", "Dapper", "Next.js", "SQL Server"],
    shots: [
      { file: "memo-check.webp", width: 1600, height: 1249, caption: { th: "ตรวจงบทีละบรรทัด และบอกทันทีว่าพอหรือขาดเท่าไร", en: "Each line is checked against the budget, showing any shortfall" } },
      { file: "memo-list.webp", width: 1600, height: 1000, caption: { th: "รายการ memo และสถานะ", en: "Memo list with status" } },
      { file: "memo-approval.webp", width: 1600, height: 476, caption: { th: "สายอนุมัติที่ระบบสร้างให้", en: "The generated approval line" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "REQ", title: { th: "ร่าง", en: "Draft" }, sub: same("draft") },
        { at: [1, 0], tag: "APPR", title: { th: "รออนุมัติ", en: "Waiting" }, sub: { th: "ผู้อนุมัติคนแรก", en: "first approver" } },
        { at: [2, 0], tag: "APPR", title: { th: "ระหว่างอนุมัติ", en: "In approval" }, sub: { th: "ไล่ตามสายอนุมัติ", en: "along the line" } },
        { at: [3, 0], tag: "END", title: { th: "อนุมัติแล้ว", en: "Approved" }, sub: { th: "สร้าง PDF", en: "PDF generated" }, kind: "core" },
        { at: [0, 1], tag: "COMM", title: { th: "รอกรรมการ", en: "Committee" }, sub: { th: "เฉพาะที่ต้องโหวต", en: "when required" } },
        { at: [2, 1], tag: "COMM", title: { th: "กรรมการโหวต", en: "Voting" }, sub: { th: "ใช้เสียงข้างมาก", en: "majority vote" } },
        { at: [3, 1], tag: "END", title: { th: "ไม่ผ่าน", en: "Rejected" }, sub: { th: "ปิดคำขอ", en: "request closed" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("SUBMIT") },
        { from: [1, 0], to: [2, 0], label: same("APPROVE") },
        { from: [2, 0], to: [3, 0], label: same("FINAL") },
        { from: [0, 0], to: [0, 1], label: same("COMMITTEE") },
        { from: [0, 1], to: [2, 1], label: same("VOTE") },
        { from: [2, 1], to: [2, 0], label: same("MAJORITY") },
        { from: [2, 1], to: [3, 1], label: same("NOT PASSED") },
      ],
    },
  },
  {
    slug: "sap-lsmw",
    name: "SAP Master Data (LSMW)",
    summary: {
      th: "สร้าง profit center และ cost center จำนวนมากใน SAP ผ่าน LSMW โดยใช้ Claude Code ช่วยตรวจไฟล์ โหลดข้อมูล และตรวจผล",
      en: "Bulk creation of profit centers and cost centers in SAP through LSMW, with Claude Code helping to check files, load data and verify the result.",
    },
    stack: ["SAP", "LSMW", "SAP GUI Scripting", "Python", "VBScript", "Claude Code"],
    notes: [
      { th: "ให้ AI อ่านคู่มือเดิมและไล่ปัญหาจากการโหลดจริง จนพบเงื่อนไขที่คู่มือไม่ได้บอก เช่น วันที่ผิดรูปแบบถูกตัดทิ้งโดยไม่มี error", en: "AI read the existing manual and traced problems from real loads, which surfaced rules the manual left out, such as badly formatted dates being cut without an error." },
      { th: "เก็บขั้นตอนที่ใช้ได้จริงไว้เป็นสคริปต์และ skill เพื่อให้รอบถัดไปทำตามลำดับเดิม", en: "The steps that worked were saved as scripts and a reusable skill, so the next batch follows the same order." },
      { th: "ตรวจรูปแบบไฟล์และรหัสซ้ำก่อนโหลด แล้วเทียบทุกรายการใน SAP กับไฟล์หลังโหลด", en: "Files are checked for format and duplicates before loading, and every record in SAP is compared with the file afterwards." },
      { th: "คนเป็นผู้ login ผู้ขอยืนยันผลในระบบทดสอบ และต้องอนุมัติก่อนโหลดเข้า production ทุกครั้ง", en: "A person signs in, the requester confirms the test result, and every production load needs approval." },
    ],
    shots: [
      { file: "lsmw-check.webp", width: 1474, height: 532, caption: { th: "ผลตรวจไฟล์ก่อนโหลด", en: "File check before loading" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "FILE", title: { th: "ไฟล์จากผู้ขอ", en: "Request file" }, sub: same("Excel") },
        { at: [1, 0], tag: "AI", title: same("Claude Code"), sub: { th: "ตรวจ, สั่งสคริปต์", en: "checks, runs script" }, kind: "core" },
        { at: [2, 0], tag: "TEST", title: { th: "SAP ทดสอบ", en: "SAP test" }, sub: same("LSMW"), kind: "external", icon: "sap" },
        { at: [3, 0], tag: "PROD", title: { th: "SAP ใช้งานจริง", en: "SAP production" }, sub: same("LSMW"), kind: "external", icon: "sap" },
        { at: [1, 1], tag: "SKILL", title: { th: "สคริปต์", en: "Scripts" }, sub: same("SAP GUI Scripting"), icon: "python" },
        { at: [2, 1], tag: "USER", title: { th: "ผู้ขอ", en: "Requester" }, sub: { th: "ยืนยันผล", en: "confirms result" } },
        { at: [3, 1], tag: "CHECK", title: { th: "เทียบกับไฟล์", en: "Compare" }, sub: { th: "ทุกรายการ", en: "every record" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("CHECK") },
        { from: [1, 1], to: [1, 0], label: same("USE") },
        { from: [1, 0], to: [2, 0], label: same("LOAD") },
        { from: [2, 0], to: [2, 1], label: same("REVIEW") },
        { from: [2, 0], to: [3, 0], label: same("APPROVED") },
        { from: [3, 0], to: [3, 1], label: same("VERIFY") },
      ],
    },
  },
  {
    slug: "power-automate",
    name: "Power Automate",
    summary: {
      th: "ชุด cloud flow ที่เชื่อมระบบภายในเข้าด้วยกัน ทั้ง sync ข้อมูลตามรอบ รับคำขอจากระบบอื่น และแจ้งเตือนเมื่อทำงานไม่สำเร็จ",
      en: "Cloud flows that connect internal systems: scheduled syncs, requests from other systems, and alerts when a run fails.",
    },
    stack: ["Power Automate", "On-premises data gateway", "Custom connector", "Desktop flow", "SharePoint", "Outlook", "Teams", "SQL Server"],
    shots: [
      { file: "flow-exchange-rate.webp", width: 1176, height: 1031, caption: { th: "สั่ง desktop flow ดึงอัตราแลกเปลี่ยน และแจ้งเข้า Teams เมื่อไม่สำเร็จ", en: "Runs a desktop flow for exchange rates and posts to Teams on failure" } },
      { file: "flow-sap-password.webp", width: 1147, height: 1064, caption: { th: "รับรายชื่อพนักงานแล้วตอบกลับทันที จากนั้นสั่ง desktop flow ไปรีเซ็ตรหัสผ่านใน SAP", en: "Takes a list of staff, replies at once, then has a desktop flow reset their SAP passwords" } },
      { file: "flow-org-chart.webp", width: 868, height: 1399, caption: { th: "API ผังองค์กรให้ intranet อ่านจาก SQL Server แล้วตอบกลับเป็นรายชื่อ", en: "Org chart API for the intranet, reading SQL Server and returning the staff list" } },
      { file: "flow-teams-message.webp", width: 868, height: 1399, caption: { th: "API กลางให้ระบบอื่นส่งข้อความเข้ากลุ่ม Teams และแจ้งผู้ดูแลเมื่อส่งไม่สำเร็จ", en: "Shared API that posts messages to Teams group chats and tells the admin when one fails" } },
      { file: "flow-sap-doc-upload.webp", width: 986, height: 1204, caption: { th: "รับเอกสาร SAP เป็น PDF กับ Excel แล้วสร้างโฟลเดอร์และเก็บไฟล์ใน SharePoint", en: "Receives SAP documents as PDF and Excel, creates the folders and files them in SharePoint" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "START", title: { th: "ตัวเริ่มงาน", en: "Trigger" }, sub: { th: "ตั้งเวลา, HTTP", en: "schedule, HTTP" } },
        { at: [1, 0], tag: "FLOW", title: same("Cloud flow"), sub: same("Power Automate"), kind: "core", icon: "power-automate" },
        { at: [2, 0], tag: "GATEWAY", title: same("Data gateway"), sub: same("on-premises") },
        { at: [3, 0], tag: "DB", title: { th: "ข้อมูลภายใน", en: "Internal data" }, sub: same("SQL Server"), kind: "store", icon: "sql-server" },
        { at: [0, 1], tag: "M365", title: same("Microsoft 365"), sub: same("Outlook, SharePoint"), kind: "external" },
        { at: [1, 1], tag: "ALERT", title: same("Teams"), sub: { th: "แจ้งทีมที่ดูแล", en: "alerts the owners" }, kind: "external", icon: "teams" },
        { at: [2, 1], tag: "API", title: { th: "API ภายใน", en: "Internal APIs" }, sub: same("custom connector") },
      ],
      edges: [
        { from: [0, 1], to: [0, 0], label: same("EVENT") },
        { from: [0, 0], to: [1, 0], label: same("RUN") },
        { from: [1, 0], to: [2, 0], label: same("CONNECT") },
        { from: [2, 0], to: [3, 0], label: same("READ/WRITE") },
        { from: [2, 0], to: [2, 1], label: same("CALL") },
        { from: [1, 0], to: [1, 1], label: same("ON ERROR"), dashed: true },
      ],
    },
  },
  {
    slug: "room-reservation",
    name: "Room Reservation Sync",
    summary: {
      th: "พนักงานจองห้องประชุมและที่นั่งใน Outlook แล้ว flow ดึงการจองเข้าระบบจองกลาง เพื่อให้จอหน้าห้องแสดงสถานะล่าสุด",
      en: "Staff book meeting rooms and desks in Outlook. A flow copies the bookings into the reservation system so the room boards stay current.",
    },
    stack: ["Power Automate", "Outlook", "On-premises data gateway", "SQL Server", "Teams"],
    shots: [
      { file: "flow-room-sync.webp", width: 1176, height: 1023, caption: { th: "Flow ที่ใช้งานจริง อ่านปฏิทินห้องจาก Outlook และแจ้งเข้า Teams เมื่อขั้นตอนใดไม่สำเร็จ", en: "The live flow: reads room calendars from Outlook and posts to Teams when a step fails" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "M365", title: same("Outlook"), sub: { th: "ปฏิทินห้อง, ที่นั่ง", en: "room calendars" }, kind: "external", icon: "outlook" },
        { at: [1, 0], tag: "FLOW", title: same("Cloud flow"), sub: { th: "ทุก 2 นาที", en: "every 2 minutes" }, kind: "core", icon: "power-automate" },
        { at: [2, 0], tag: "GATEWAY", title: same("Data gateway"), sub: same("on-premises") },
        { at: [3, 0], tag: "DB", title: { th: "ระบบจอง", en: "Reservations" }, sub: same("SQL Server"), kind: "store", icon: "sql-server" },
        { at: [1, 1], tag: "ALERT", title: same("Teams"), sub: { th: "เมื่อไม่สำเร็จ", en: "on failure" }, kind: "external", icon: "teams" },
        { at: [3, 1], tag: "BOARD", title: { th: "จอแสดงสถานะ", en: "Room board" }, sub: { th: "ว่าง, ไม่ว่าง", en: "free or busy" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("READ") },
        { from: [1, 0], to: [2, 0], label: same("SEND") },
        { from: [2, 0], to: [3, 0], label: same("SAVE") },
        { from: [1, 0], to: [1, 1], label: same("ON ERROR"), dashed: true },
        { from: [3, 0], to: [3, 1], label: same("SHOW") },
      ],
    },
  },
  {
    slug: "sap-webservice",
    name: "SAP Webservice",
    summary: {
      th: "ตัวกลางระหว่าง SAP กับระบบ back-office เปิดเป็น REST API และมี scheduled job ดึง master data ไปให้ระบบปลายทาง",
      en: "The layer between SAP and the back-office systems: a REST API plus scheduled jobs that deliver master data to them.",
    },
    stack: ["ASP.NET Core", "Hangfire", "SOAP", "SQL Server", "SAP"],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "ERP", title: same("SAP"), sub: same("SOAP service"), kind: "external", icon: "sap" },
        { at: [1, 0], tag: "API", title: same("REST middleware"), sub: same("ASP.NET Core"), kind: "core", icon: "dotnet" },
        { at: [2, 0], tag: "DB", title: { th: "ข้อมูลกลาง", en: "Shared data" }, sub: same("SQL Server"), kind: "store", icon: "sql-server" },
        { at: [3, 0], tag: "APP", title: { th: "ระบบปลายทาง", en: "Consumers" }, sub: { th: "ทรัพย์สิน, งบ", en: "assets, budgets" } },
        { at: [1, 1], tag: "JOB", title: { th: "งานตามเวลา", en: "Scheduled jobs" }, sub: same("Hangfire") },
        { at: [2, 1], tag: "MAIL", title: { th: "แจ้งเตือน", en: "Alerts" }, sub: { th: "เมื่อ sync พลาด", en: "on failed sync" } },
      ],
      edges: [
        { from: [1, 1], to: [1, 0], label: same("TRIGGER") },
        { from: [0, 0], to: [1, 0], label: same("SOAP") },
        { from: [1, 0], to: [2, 0], label: same("STORE") },
        { from: [2, 0], to: [3, 0], label: same("READ") },
        { from: [1, 1], to: [2, 1], label: same("ON ERROR"), dashed: true },
      ],
    },
  },
  {
    slug: "timesheet",
    name: "Timesheet (TMS)",
    summary: {
      th: "ระบบแบ่งสัดส่วนงานรายเดือนของแต่ละหน่วยงาน ลงถึงระดับผลิตภัณฑ์และประเทศ",
      en: "Each department splits its month of work by percentage, down to product and country.",
    },
    stack: [".NET 8", "Dapper", "Next.js", "HeroUI", "SQL Server"],
    shots: [
      { file: "tms-chart.webp", width: 1600, height: 1220, caption: { th: "แก้สัดส่วนบนแผนผังได้โดยตรง", en: "Percentages are edited directly on the chart" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "USER", title: { th: "หน่วยงาน", en: "Department" }, sub: { th: "กรอกรายเดือน", en: "monthly entry" } },
        { at: [1, 0], tag: "SPLIT", title: { th: "แบ่งสัดส่วน", en: "Allocation" }, sub: { th: "tree, chart", en: "tree, chart" }, kind: "core" },
        { at: [2, 0], tag: "API", title: { th: "ตรวจยอดรวม", en: "Validation" }, sub: { th: "ไม่เกิน 100%", en: "up to 100%" } },
        { at: [3, 0], tag: "DB", title: { th: "ข้อมูลรายเดือน", en: "Monthly data" }, sub: same("SQL Server"), kind: "store", icon: "sql-server" },
        { at: [2, 1], tag: "TRACK", title: { th: "ติดตามการส่ง", en: "Tracking" }, sub: { th: "รายหน่วยงาน", en: "by department" } },
        { at: [3, 1], tag: "REPORT", title: { th: "รายงาน", en: "Reports" }, sub: { th: "Excel", en: "Excel" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("ENTER") },
        { from: [1, 0], to: [2, 0], label: same("SAVE") },
        { from: [2, 0], to: [3, 0], label: same("STORE") },
        { from: [3, 0], to: [3, 1] },
        { from: [3, 1], to: [2, 1] },
      ],
    },
  },
  {
    slug: "ams",
    name: "AMS",
    summary: {
      th: "ระบบทรัพย์สินองค์กร แผนภาพเป็นขั้นตอนโอนผู้ถือครอง ซึ่งผู้รับต้องยืนยันก่อนลงบัญชี",
      en: "Corporate asset management. The diagram shows a holder transfer, where the new holder must accept before anything is posted.",
    },
    stack: ["ASP.NET Web Forms", "SQL Server", "Oracle", "SAP", "SOAP"],
    drawings: [
      { file: "ams-workflow.webp", width: 2544, height: 1432, wide: true, caption: { th: "Workflow: สถานะของใบย้ายทรัพย์สิน ใบขอโอน และใบรับโอน", en: "Workflow: states of the movement, transfer request and transfer acceptance documents" } },
      { file: "ams-architecture.webp", width: 1920, height: 1368, wide: true, caption: { th: "Architecture: SAP Web Service ดึงทรัพย์สินจาก SAP ตามเวลา ส่วน AMS ลงบัญชีกลับไปที่ SAP", en: "Architecture: SAP Web Service pulls assets from SAP on a schedule, and AMS posts back to SAP" } },
      { file: "ams-db-schema.webp", width: 2360, height: 1840, wide: true, caption: { th: "Database schema: เอกสารทุกประเภทอ้างอิงทะเบียนทรัพย์สินตารางเดียว", en: "Database schema: every document type refers to one asset register" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "REQ", title: { th: "ขอโอน", en: "Request" }, sub: { th: "เลือกทรัพย์สิน", en: "pick assets" } },
        { at: [1, 0], tag: "APPR", title: { th: "อนุมัติปล่อย", en: "Release" }, sub: { th: "สายอนุมัติต้นทาง", en: "sender approval" } },
        { at: [2, 0], tag: "USER", title: { th: "ผู้รับยืนยัน", en: "Acceptance" }, sub: { th: "ผู้ถือครองใหม่", en: "new holder" }, kind: "core" },
        { at: [3, 0], tag: "APPR", title: { th: "อนุมัติรับ", en: "Final approval" }, sub: { th: "สายอนุมัติปลายทาง", en: "receiver approval" } },
        { at: [2, 1], tag: "DB", title: { th: "ทะเบียนทรัพย์สิน", en: "Asset register" }, sub: { th: "sync ตามเวลา", en: "scheduled sync" }, kind: "store" },
        { at: [3, 1], tag: "ERP", title: same("SAP"), sub: { th: "ลงบัญชี", en: "posting" }, kind: "external", icon: "sap" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("SUBMIT") },
        { from: [1, 0], to: [2, 0], label: same("RELEASE") },
        { from: [2, 0], to: [3, 0], label: same("ACCEPT") },
        { from: [3, 0], to: [3, 1], label: same("POST") },
        { from: [3, 1], to: [2, 1], label: same("LOAD"), dashed: true },
      ],
    },
  },
  {
    slug: "edi",
    name: "EDI / LSR",
    summary: {
      th: "ระบบคลังสินค้าและงานขนส่ง ตั้งแต่ใบสั่งขาย เบิกสินค้า จัดส่ง จนถึงวางบิลและปิดเดือน",
      en: "Inventory and logistics, from sales order through stock issue and delivery to billing and month-end.",
    },
    stack: ["ASP.NET", "SQL Server", "Oracle", "SAP"],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "SALE", title: { th: "ใบสั่งขาย", en: "Sales order" }, sub: { th: "มีสายอนุมัติ", en: "with approval" } },
        { at: [1, 0], tag: "PLAN", title: { th: "แผนส่งของ", en: "Delivery plan" }, sub: { th: "สร้างอัตโนมัติ", en: "auto-created" } },
        { at: [2, 0], tag: "STOCK", title: { th: "เบิกสินค้า", en: "Stock issue" }, sub: { th: "ระบุ serial", en: "by serial no." }, kind: "core" },
        { at: [3, 0], tag: "DO", title: { th: "ใบส่งของ", en: "Delivery order" }, sub: { th: "ตัดสต็อก", en: "stock deducted" } },
        { at: [0, 1], tag: "BILL", title: same("Forwarder"), sub: { th: "ตรวจบิลขนส่ง", en: "freight billing" } },
        { at: [1, 1], tag: "SHIP", title: { th: "งานขนส่ง", en: "Freight job" }, sub: { th: "ต้นทุนราย job", en: "cost per job" } },
        { at: [2, 1], tag: "ERP", title: same("SAP"), sub: { th: "บัญชี", en: "accounting" }, kind: "external", icon: "sap" },
        { at: [3, 1], tag: "BILL", title: { th: "ใบแจ้งหนี้", en: "Invoice" }, sub: { th: "วางบิลลูกค้า", en: "customer billing" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("ORDER") },
        { from: [1, 0], to: [2, 0], label: same("PICK") },
        { from: [2, 0], to: [3, 0], label: same("DELIVER") },
        { from: [1, 0], to: [1, 1], label: same("SHIP") },
        { from: [1, 1], to: [0, 1], label: same("COST") },
        { from: [1, 1], to: [2, 1], label: same("MONTH-END"), dashed: true },
        { from: [3, 0], to: [3, 1], label: same("BILL") },
        { from: [3, 1], to: [2, 1], label: same("POST"), dashed: true },
      ],
    },
  },
  {
    slug: "account-lifecycle",
    name: "Account Lifecycle (NAC)",
    summary: {
      th: "เปิด แก้ และปิดบัญชีพนักงานอัตโนมัติ ตั้งแต่วันเข้างานจนถึงวันลาออก",
      en: "Creates, updates and closes employee accounts automatically, from joining to leaving.",
    },
    stack: ["Power Automate", "Microsoft Graph", "Azure Automation runbook", "Microsoft Entra ID", "SharePoint", "On-premises data gateway", "Custom connector", "Active Directory", "Power Apps"],
    shots: [
      { file: "flow-create-ad.webp", width: 750, height: 1172, caption: { th: "สร้างบัญชี: เรียก custom connector ไปสร้างผู้ใช้ใน Active Directory", en: "New account: a custom connector creates the user in Active Directory" } },
      { file: "flow-license.webp", width: 840, height: 1290, caption: { th: "หลังสร้างบัญชี: เปิด MFA, รัน runbook และกำหนด license", en: "After creation: turn on MFA, run a runbook and assign the licence" } },
      { file: "flow-group-runbook.webp", width: 924, height: 1294, caption: { th: "สร้างกลุ่มเมลผ่าน Microsoft Graph แล้วให้ Azure runbook ตั้งค่าส่วนที่ Graph ทำไม่ได้", en: "Creates a mail group through Microsoft Graph, then Azure runbooks set what Graph cannot" } },
      { file: "flow-group-sync.webp", width: 819, height: 1330, caption: { th: "Sync สมาชิกกลุ่มเมล: อ่านข้อมูลจาก SQL Server แล้วเทียบกับกลุ่มใน Microsoft Graph", en: "Mail-group sync: reads SQL Server and compares it with the groups in Microsoft Graph" } },
      { file: "flow-resign.webp", width: 980, height: 1207, caption: { th: "พนักงานลาออก: ค้นหาบัญชีผ่าน Microsoft Graph และบันทึกผลกลับ", en: "Leavers: finds the account through Microsoft Graph and records the result" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "APP", title: { th: "คำขอจาก HR", en: "HR request" }, sub: same("Power Apps"), icon: "power-apps" },
        { at: [1, 0], tag: "FLOW", title: same("Cloud flow"), sub: same("Power Automate"), kind: "core", icon: "power-automate" },
        { at: [2, 0], tag: "GATEWAY", title: same("Data gateway"), sub: same("custom connector") },
        { at: [3, 0], tag: "DIRECTORY", title: same("On-prem AD"), sub: { th: "ผ่าน MXNAC API", en: "via MXNAC API" }, kind: "external" },
        { at: [0, 1], tag: "LIST", title: same("SharePoint"), sub: { th: "ข้อมูล, สถานะ", en: "records, status" }, kind: "store", icon: "sharepoint" },
        { at: [1, 1], tag: "API", title: same("Microsoft Graph"), sub: { th: "ผู้ใช้, กลุ่มเมล", en: "users, mail groups" } },
        { at: [2, 1], tag: "CLOUD", title: same("Microsoft 365"), sub: same("Entra ID, Exchange"), kind: "external" },
        { at: [3, 1], tag: "RUNBOOK", title: same("Azure runbook"), sub: { th: "flow เป็นตัวสั่งรัน", en: "started by the flow" }, icon: "azure" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("START") },
        { from: [0, 0], to: [0, 1], label: same("SAVE") },
        { from: [1, 0], to: [2, 0], label: same("CALL") },
        { from: [2, 0], to: [3, 0], label: same("APPLY") },
        { from: [1, 0], to: [1, 1], label: same("CALL") },
        { from: [1, 1], to: [2, 1], label: same("UPDATE") },
        { from: [3, 1], to: [2, 1], label: same("SETTINGS") },
      ],
    },
  },
  {
    slug: "mxnac",
    name: "MXNAC",
    summary: {
      th: "API สำหรับงานบัญชีพนักงานใน Active Directory ทั้งสร้าง แก้ไข ปิดบัญชี และ sync ข้อมูลจาก HR",
      en: "API for employee accounts in Active Directory: create, update, disable, and sync attributes from HR data.",
    },
    stack: ["ASP.NET Core", "Swagger", "Active Directory", "PowerShell", "Microsoft Graph", "SQL Server"],
    shots: [
      { file: "mxnac-api.webp", width: 2000, height: 1416, caption: { th: "Endpoint หลักบางส่วนจาก Swagger", en: "Some of the main endpoints in Swagger" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "FLOW", title: { th: "ระบบที่เรียก", en: "Callers" }, sub: { th: "flow, แอปภายใน", en: "flows, apps" } },
        { at: [1, 0], tag: "API", title: same("MXNAC API"), sub: same("ASP.NET Core"), kind: "core", icon: "dotnet" },
        { at: [2, 0], tag: "AD", title: same("Directory"), sub: { th: "ในองค์กร", en: "on-premises" }, kind: "external" },
        { at: [3, 0], tag: "APP", title: { th: "ระบบที่ใช้ AD", en: "AD-based apps" }, sub: { th: "ข้อมูลตรงกัน", en: "consistent data" } },
        { at: [0, 1], tag: "HR", title: { th: "ข้อมูล HR", en: "HR data" }, sub: { th: "สังกัด, ตำแหน่ง", en: "unit, position" }, kind: "store" },
        { at: [1, 1], tag: "SYNC", title: { th: "เทียบส่วนต่าง", en: "Compare" }, sub: { th: "แก้เฉพาะที่ต่าง", en: "changes only" } },
        { at: [2, 1], tag: "MAIL", title: { th: "เมลสรุป", en: "Summary mail" }, sub: { th: "ผลการ sync", en: "sync results" } },
      ],
      edges: [
        { from: [0, 1], to: [1, 1], label: same("READ") },
        { from: [1, 1], to: [1, 0], label: same("CHANGES") },
        { from: [0, 0], to: [1, 0], label: same("CALL") },
        { from: [1, 0], to: [2, 0], label: same("UPDATE") },
        { from: [2, 0], to: [3, 0], label: same("READ") },
        { from: [1, 1], to: [2, 1], label: same("REPORT"), dashed: true },
      ],
    },
  },
  {
    slug: "e-name-card",
    name: "E-Name Card",
    summary: {
      th: "นามบัตรดิจิทัลของพนักงาน สแกน QR แล้วบันทึกลงรายชื่อในมือถือได้ทันที",
      en: "Digital name cards for staff. Scanning the QR code saves the contact straight to a phone.",
    },
    stack: [".NET 9", "Azure Blob Storage", "Azure Key Vault", "Microsoft Entra ID", "Kubernetes", "Power Automate"],
    shots: [
      { file: "name-card.webp", width: 390, height: 242, caption: { th: "นามบัตรดิจิทัล", en: "Digital business card" } },
      { file: "flow-vcard.webp", width: 688, height: 1288, caption: { th: "Flow สร้างไฟล์ contact ของแต่ละคนแล้วเก็บใน Azure Blob Storage", en: "The flow that builds each contact file and stores it in Azure Blob Storage" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "USER", title: { th: "พนักงาน", en: "Employee" }, sub: { th: "เปิดนามบัตร", en: "opens the card" } },
        { at: [1, 0], tag: "WEB", title: same("E-Name Card"), sub: same(".NET, Kubernetes"), kind: "core", icon: "kubernetes" },
        { at: [2, 0], tag: "FILE", title: same("Blob Storage"), sub: { th: "ไฟล์ contact", en: "contact files" }, kind: "store", icon: "azure" },
        { at: [3, 0], tag: "PHONE", title: { th: "มือถือผู้รับ", en: "Any phone" }, sub: { th: "บันทึกรายชื่อ", en: "saves contact" } },
        { at: [1, 1], tag: "SSO", title: same("Entra ID"), sub: { th: "บัญชีองค์กร", en: "work account" }, kind: "external" },
        { at: [2, 1], tag: "FLOW", title: same("Cloud flow"), sub: same("Power Automate"), icon: "power-automate" },
        { at: [3, 1], tag: "HR", title: { th: "ข้อมูลพนักงาน", en: "HR data" }, sub: { th: "ชื่อ, ตำแหน่ง", en: "name, position" } },
      ],
      edges: [
        { from: [3, 1], to: [2, 1], label: same("EXPORT") },
        { from: [2, 1], to: [2, 0], label: same("WRITE") },
        { from: [0, 0], to: [1, 0], label: same("OPEN") },
        { from: [1, 0], to: [1, 1], label: same("SIGN IN"), dashed: true },
        { from: [1, 0], to: [2, 0], label: same("READ") },
        { from: [3, 0], to: [2, 0], label: same("SCAN QR") },
      ],
    },
  },
  {
    slug: "ethics-dashboard",
    name: "Ethics Dashboard",
    summary: {
      th: "Dashboard ติดตามผลแบบทดสอบจรรยาบรรณของพนักงาน ดูได้ตามหน่วยงานและสายบังคับบัญชา",
      en: "Dashboard for the employee code-of-conduct test, broken down by unit and reporting line.",
    },
    stack: [".NET 8", "Next.js", "ECharts", "Microsoft Forms", "Power Automate", "SQL Server"],
    shots: [
      { file: "ethics-overview.webp", width: 1600, height: 1000, caption: { th: "ภาพรวมความคืบหน้า", en: "Overall progress" } },
      { file: "ethics-hex.webp", width: 1600, height: 1000, caption: { th: "ดูตามสายบังคับบัญชา", en: "Progress by reporting line" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "TEST", title: { th: "แบบทดสอบ", en: "Online test" }, sub: same("Microsoft Forms"), kind: "external" },
        { at: [1, 0], tag: "FLOW", title: { th: "ตรวจคะแนน", en: "Scoring" }, sub: same("Power Automate"), icon: "power-automate" },
        { at: [2, 0], tag: "DB", title: { th: "ผลสอบ", en: "Results" }, sub: same("SQL Server"), kind: "store", icon: "sql-server" },
        { at: [3, 0], tag: "WEB", title: same("Dashboard"), sub: same("Next.js, ECharts"), kind: "core", icon: "nextjs" },
        { at: [1, 1], tag: "MAIL", title: { th: "แจ้งผล", en: "Result mail" }, sub: { th: "ผ่าน, ไม่ผ่าน", en: "pass or fail" } },
        { at: [2, 1], tag: "HR", title: { th: "ผังองค์กร", en: "Org chart" }, sub: { th: "สายบังคับบัญชา", en: "reporting lines" }, kind: "store" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("SUBMIT") },
        { from: [1, 0], to: [2, 0], label: same("SAVE") },
        { from: [1, 0], to: [1, 1], label: same("NOTIFY") },
        { from: [2, 1], to: [2, 0], label: same("JOIN") },
        { from: [2, 0], to: [3, 0], label: same("API") },
      ],
    },
  },
  {
    slug: "crisis-response",
    name: "Crisis Response",
    summary: {
      th: "แอปแจ้งเหตุฉุกเฉินให้พนักงานกดรับทราบ ทำขึ้นใหม่จาก Power App เดิมโดยออกแบบให้ใช้บนมือถือเป็นหลัก",
      en: "Emergency alerts that employees acknowledge. A mobile-first rebuild of an existing Power App.",
    },
    stack: [".NET 8", "Next.js", "Microsoft Graph", "SharePoint", "Microsoft Entra ID", "Power Automate", "Power BI"],
    shots: [
      { file: "crisis-alert.webp", width: 840, height: 1640, caption: { th: "เลือกสถานที่และประเภทเหตุ", en: "Choosing the location and incident type" } },
      { file: "crisis-represent.webp", width: 840, height: 1640, caption: { th: "รับทราบแทนคนที่ตอบเองไม่ได้", en: "Acknowledging for someone who cannot respond" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "LEAD", title: { th: "ผู้แจ้งเหตุ", en: "Commander" }, sub: { th: "เลือกเหตุ, สถานที่", en: "incident, location" } },
        { at: [1, 0], tag: "WEB", title: same("Web app"), sub: same("Next.js"), kind: "core", icon: "nextjs" },
        { at: [2, 0], tag: "API", title: same("Backend"), sub: { th: "กันแจ้งซ้ำ", en: "blocks duplicates" }, icon: "dotnet" },
        { at: [3, 0], tag: "LIST", title: same("SharePoint"), sub: { th: "รายชื่อ, สถานะ", en: "members, status" }, kind: "store", icon: "sharepoint" },
        { at: [1, 1], tag: "COUNT", title: { th: "ตัวนับ", en: "Live count" }, sub: { th: "ตอบแล้วกี่คน", en: "who has responded" } },
        { at: [2, 1], tag: "USER", title: { th: "พนักงาน", en: "Employees" }, sub: { th: "กดรับทราบ", en: "acknowledge" } },
        { at: [3, 1], tag: "FLOW", title: same("Power Automate"), sub: { th: "ส่งคำขอรับทราบ", en: "sends requests" }, icon: "power-automate" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("ALERT") },
        { from: [1, 0], to: [2, 0], label: same("CALL") },
        { from: [2, 0], to: [3, 0], label: same("GRAPH API") },
        { from: [3, 0], to: [3, 1], label: same("TRIGGER") },
        { from: [3, 1], to: [2, 1], label: same("SEND") },
        { from: [1, 0], to: [1, 1] },
      ],
    },
  },
  {
    slug: "key-initiative",
    name: "Key Initiative Update",
    summary: {
      th: "เว็บอัปเดตความคืบหน้าของโครงการสำคัญ ทำงานบน SharePoint list เดิมผ่าน Microsoft Graph",
      en: "Progress updates for key initiatives, working on the existing SharePoint list through Microsoft Graph.",
    },
    stack: [".NET 8", "Next.js", "Microsoft Graph", "SharePoint", "Microsoft Entra ID"],
    shots: [
      { file: "key-initiative.webp", width: 1600, height: 765, caption: { th: "รายการโครงการและความคืบหน้าล่าสุด", en: "Initiative list and latest progress" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "USER", title: { th: "เจ้าของโครงการ", en: "Owner" }, sub: { th: "เห็นเฉพาะของตน", en: "own records only" } },
        { at: [1, 0], tag: "WEB", title: same("Web app"), sub: same("Next.js"), kind: "core", icon: "nextjs" },
        { at: [2, 0], tag: "API", title: same("Backend"), sub: { th: "ตรวจสิทธิ์", en: "checks access" }, icon: "dotnet" },
        { at: [3, 0], tag: "LIST", title: same("SharePoint"), sub: { th: "list เดิม", en: "existing list" }, kind: "store", icon: "sharepoint" },
        { at: [2, 1], tag: "MAIL", title: { th: "เมลแจ้ง", en: "Email" }, sub: { th: "เมื่อมีการแก้", en: "on each update" } },
        { at: [3, 1], tag: "LOG", title: { th: "ประวัติแก้ไข", en: "Change log" }, sub: { th: "ค่าเดิม, ค่าใหม่", en: "old and new" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("UPDATE") },
        { from: [1, 0], to: [2, 0], label: same("CALL") },
        { from: [2, 0], to: [3, 0], label: same("GRAPH API") },
        { from: [2, 0], to: [2, 1] },
        { from: [3, 0], to: [3, 1] },
      ],
    },
  },
  {
    slug: "arm",
    name: "ARM",
    summary: {
      th: "ระบบติดตามลูกหนี้รายเดือน ตั้งแต่นำเข้าข้อมูล แยกสถานะหนี้ จนถึงส่งเมลให้ฝ่ายขายและลูกค้า",
      en: "Monthly receivables follow-up, from import and classification to emails for sales and customers.",
    },
    stack: ["ASP.NET Web Forms", "jQuery", "Bootstrap", "SQL Server", "MailCenter", "SAP"],
    shots: [
      { file: "arm-aging.webp", width: 1600, height: 1059, caption: { th: "รายงานอายุหนี้จากไฟล์ SAP จัดกลุ่มตามลูกค้า พร้อมสถานะการส่งเมล", en: "Aging report from an SAP file, grouped by customer with email status" } },
      { file: "arm-mail.webp", width: 1600, height: 1059, caption: { th: "ตรวจเมลทวงหนี้ก่อนส่ง ตารางมาจาก invoice ที่เลือก", en: "Reviewing a reminder before sending, with the chosen invoices" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "ERP", title: same("SAP"), sub: { th: "ไฟล์ลูกหนี้", en: "receivables file" }, kind: "external", icon: "sap" },
        { at: [1, 0], tag: "LOAD", title: { th: "นำเข้า, ตรวจ", en: "Import, verify" }, sub: { th: "รายเดือน", en: "monthly" } },
        { at: [2, 0], tag: "SPLIT", title: { th: "แยกสถานะหนี้", en: "Classify" }, sub: { th: "ตามอายุหนี้", en: "by age of debt" }, kind: "core" },
        { at: [3, 0], tag: "MAIL", title: { th: "เมลฝ่ายขาย", en: "Sales email" }, sub: { th: "รายผู้ดูแล", en: "per account owner" } },
        { at: [1, 1], tag: "MAIL", title: { th: "เมลทวงหนี้", en: "Reminder" }, sub: { th: "เลือกราย invoice", en: "chosen invoices" } },
        { at: [2, 1], tag: "STATUS", title: { th: "อัปเดตสถานะ", en: "Status update" }, sub: { th: "พร้อมหมายเหตุ", en: "with remarks" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("IMPORT") },
        { from: [1, 0], to: [2, 0], label: same("CHECK") },
        { from: [2, 0], to: [3, 0], label: same("SEND") },
        { from: [1, 0], to: [1, 1], label: same("REMIND") },
        { from: [2, 0], to: [2, 1], label: same("REVIEW") },
      ],
    },
  },
  {
    slug: "erm",
    name: "ERM",
    summary: {
      th: "ทะเบียนความเสี่ยงองค์กรรายไตรมาส มีรอบทบทวน แผนจัดการ และรายงาน risk map",
      en: "Quarterly enterprise risk register with a review cycle, treatment plans and risk-map reports.",
    },
    stack: [".NET Framework", "SQL Server"],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "OWNER", title: { th: "เจ้าของ", en: "Risk owner" }, sub: { th: "ประเมิน, วางแผน", en: "assess and plan" } },
        { at: [1, 0], tag: "RISK", title: { th: "ทะเบียน", en: "Risk register" }, sub: { th: "รายไตรมาส", en: "quarterly" }, kind: "core" },
        { at: [2, 0], tag: "REVIEW", title: { th: "ทบทวน", en: "Review" }, sub: { th: "ผู้ดูแลหน่วยงาน", en: "administrators" } },
        { at: [3, 0], tag: "NEXT", title: { th: "ไตรมาสถัดไป", en: "Next quarter" }, sub: { th: "ยกยอดอัตโนมัติ", en: "carried forward" } },
        { at: [0, 1], tag: "MAIL", title: { th: "แจ้งเตือน", en: "Reminders" }, sub: { th: "ตามรอบ", en: "each period" } },
        { at: [1, 1], tag: "REPORT", title: { th: "รายงาน", en: "Reports" }, sub: same("risk map, KRI") },
      ],
      edges: [
        { from: [0, 1], to: [0, 0], label: same("REMIND") },
        { from: [0, 0], to: [1, 0], label: same("RECORD") },
        { from: [1, 0], to: [2, 0], label: same("SUBMIT") },
        { from: [2, 0], to: [3, 0], label: same("APPROVE") },
        { from: [1, 0], to: [1, 1] },
      ],
    },
  },
  {
    slug: "express-net",
    name: "Express.Net",
    summary: {
      th: "API รับแจ้งการชำระเงินจากธนาคาร บันทึกรายการ แล้วส่งต่อให้ระบบบริการที่เกี่ยวข้อง พร้อมหน้า monitor สำหรับเจ้าหน้าที่",
      en: "Receives payment notifications from the bank, records them and forwards each to the right service, with a monitoring page for staff.",
    },
    stack: ["ASP.NET Core", "Entity Framework Core", "MySQL"],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "BANK", title: { th: "ธนาคาร", en: "Bank" }, sub: { th: "แจ้งชำระเงิน", en: "payment notice" }, kind: "external" },
        { at: [1, 0], tag: "API", title: same("Payment API"), sub: { th: "ตรวจผู้เรียก", en: "authenticated" }, kind: "core" },
        { at: [2, 0], tag: "ROUTE", title: { th: "ส่งต่อ", en: "Forwarding" }, sub: { th: "ตามรหัสบริการ", en: "by service code" } },
        { at: [3, 0], tag: "SVC", title: { th: "ระบบบริการ", en: "Services" }, sub: { th: "รับยอดชำระ", en: "receive payments" } },
        { at: [0, 1], tag: "STAFF", title: { th: "หน้า monitor", en: "Monitor" }, sub: { th: "ดูรายการ", en: "transactions" } },
        { at: [1, 1], tag: "DB", title: { th: "รายการชำระ", en: "Payments" }, sub: same("MySQL"), kind: "store", icon: "mysql" },
        { at: [2, 1], tag: "ALERT", title: same("Teams"), sub: { th: "แจ้งเจ้าหน้าที่", en: "staff alerts" }, kind: "external", icon: "teams" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("NOTIFY") },
        { from: [1, 0], to: [2, 0], label: same("ROUTE") },
        { from: [2, 0], to: [3, 0], label: same("POST") },
        { from: [1, 0], to: [1, 1], label: same("STORE") },
        { from: [1, 1], to: [0, 1], label: same("VIEW") },
        { from: [2, 0], to: [2, 1], label: same("ALERT"), dashed: true },
      ],
    },
  },
  {
    slug: "mailcenter",
    name: "MailCenter",
    summary: {
      th: "คิวอีเมลกลางที่ไม่มีหน้าเว็บให้ผู้ใช้ ระบบอื่น insert เมลลงคิว แล้ว batch คอยอ่านไปส่ง ฝากส่งผ่าน HTTP ได้ด้วย และมีตัวส่งบน Power Automate",
      en: "A shared email queue that runs in the background. Other systems insert mail into it, and a batch job reads the queue and sends. It also accepts mail over HTTP and has a Power Automate sender.",
    },
    stack: ["SQL Server", "Power Automate", "On-premises data gateway", "AWS SES", "Outlook"],
    shots: [
      { file: "flow-mail-bounce.webp", width: 800, height: 1390, caption: { th: "Flow รับ webhook จาก AWS SES เมื่อเมลตีกลับ แล้วแจ้งผลและบันทึกลงคิว", en: "Handles AWS SES bounce webhooks: sends a notice and writes to the queue" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "APP", title: { th: "ระบบงาน", en: "Applications" }, sub: { th: "insert ลงคิว", en: "insert mail" } },
        { at: [1, 0], tag: "QUEUE", title: { th: "คิวเมล", en: "Mail queue" }, sub: same("SQL Server"), kind: "core", icon: "sql-server" },
        { at: [2, 0], tag: "BATCH", title: { th: "Batch ส่งเมล", en: "Send batch" }, sub: { th: "อ่านคิวตามรอบ", en: "reads on schedule" } },
        { at: [3, 0], tag: "USER", title: { th: "ผู้รับ", en: "Recipients" }, sub: { th: "เมล, ไฟล์แนบ", en: "mail, attachments" } },
        { at: [0, 1], tag: "APP", title: { th: "ระบบอื่น", en: "Other systems" }, sub: { th: "เรียกผ่าน HTTP", en: "over HTTP" } },
        { at: [1, 1], tag: "HTTP", title: same("HTTP flow"), sub: same("Power Automate"), icon: "power-automate" },
        { at: [3, 1], tag: "BOUNCE", title: { th: "เมลตีกลับ", en: "Bounce flow" }, sub: same("Power Automate"), icon: "power-automate" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("INSERT") },
        { from: [0, 1], to: [1, 1], label: same("CALL") },
        { from: [1, 1], to: [1, 0], label: same("INSERT") },
        { from: [1, 0], to: [2, 0], label: same("READ") },
        { from: [2, 0], to: [3, 0], label: same("SEND") },
        { from: [3, 0], to: [3, 1], label: same("BOUNCE"), dashed: true },
      ],
    },
  },
  {
    slug: "intranet",
    name: "Intranet",
    summary: {
      th: "เว็บภายในสำหรับพนักงานบน Power Pages รวมข่าวสาร ปฏิทิน เอกสาร และทางเข้าระบบอื่นไว้ที่เดียว",
      en: "The staff site on Power Pages, bringing news, the calendar, documents and links to other systems into one place.",
    },
    stack: ["Power Pages", "Dataverse", "JavaScript", "CSS"],
    shots: [
      { file: "intranet-home.webp", width: 1520, height: 622, caption: { th: "หน้าแรกและทางเข้าระบบงาน", en: "Home page and app launcher" } },
      { file: "intranet-calendar.webp", width: 1520, height: 510, caption: { th: "ปฏิทินองค์กร", en: "Company calendar" } },
      { file: "intranet-regulation.webp", width: 1512, height: 738, caption: { th: "หน้าระเบียบบริษัท แยกตามหมวด เปิดเอกสารได้ทั้งไทยและอังกฤษ", en: "Company regulations by category, with documents in Thai and English" } },
      { file: "intranet-downloads.webp", width: 1512, height: 770, caption: { th: "Download Center รวมไฟล์แบรนด์และ template ที่ใช้ร่วมกัน", en: "Download Center for shared brand files and templates" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "TEAM", title: { th: "ผู้ดูแลเนื้อหา", en: "Content team" }, sub: { th: "ไม่ต้องเขียนโค้ด", en: "no code needed" } },
        { at: [1, 0], tag: "APP", title: { th: "แอปจัดการ", en: "Admin app" }, sub: same("Power Apps"), icon: "power-apps" },
        { at: [2, 0], tag: "DB", title: same("Dataverse"), sub: { th: "ข่าว, เอกสาร", en: "news, documents" }, kind: "store", icon: "dataverse" },
        { at: [3, 0], tag: "WEB", title: same("Power Pages"), sub: { th: "หน้าเว็บ", en: "web pages" }, kind: "core", icon: "power-pages" },
        { at: [2, 1], tag: "FILE", title: same("SharePoint"), sub: { th: "สำเนาไฟล์", en: "file copies" }, kind: "external", icon: "sharepoint" },
        { at: [3, 1], tag: "USER", title: { th: "พนักงาน", en: "Employees" }, sub: { th: "บัญชีองค์กร", en: "work account" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("EDIT") },
        { from: [1, 0], to: [2, 0], label: same("SAVE") },
        { from: [2, 0], to: [3, 0], label: same("RENDER") },
        { from: [2, 0], to: [2, 1], label: same("COPY"), dashed: true },
        { from: [3, 1], to: [3, 0], label: same("OPEN") },
      ],
    },
  },
  {
    slug: "corporate-website",
    name: "Corporate Website",
    link: "https://www.gulfspacetech.com/",
    summary: {
      th: "เว็บไซต์องค์กรสองภาษาที่ย้ายจาก WordPress ขึ้น Webflow โดยทีมเจ้าของเนื้อหาแก้ไขเองได้ งานย้ายและดูแลเว็บใช้ทีม AI agent ที่ต่อกับ Webflow ผ่าน MCP",
      en: "Bilingual corporate website moved from WordPress to Webflow, where content owners make their own changes. A set of AI agents connected to Webflow over MCP helped with the migration and upkeep.",
    },
    stack: ["Webflow", "Webflow CMS", "JavaScript", "CSS", "Cloudflare", "Claude Code", "Webflow MCP", "Copilot Studio"],
    notes: [
      { th: "MCP: Claude Code อ่านและแก้หน้าเว็บ CMS และรูปบน Webflow ได้โดยตรง แล้ว publish ขึ้น staging ให้ตรวจ", en: "MCP: Claude Code reads and edits Webflow pages, CMS items and assets directly, then publishes to staging for review." },
      { th: "Agent: แบ่งเป็น 5 บทบาท PM ทำรายการและตรวจรับ, analyst ตัดสินว่าอะไรควรอยู่ใน CMS, dev ย้ายเนื้อหาไทยและอังกฤษ, designer ตรวจหน้าตา และ security ตรวจความปลอดภัย", en: "Agents: five roles. A PM lists and verifies the work, an analyst decides what belongs in the CMS, a developer moves Thai and English content, a designer reviews the look and a security reviewer checks for exposure." },
      { th: "Knowledge: กติกากลาง แผนที่เว็บ ปัญหาที่เคยเจอ และสิ่งที่เจ้าของเว็บตัดสินใจแล้ว เก็บเป็นโน้ตให้ agent อ่านก่อนเริ่มงาน", en: "Knowledge: shared rules, a site map, known problems and the site owner's decisions are kept as notes that agents read before starting." },
      { th: "Skill: งานที่ทำซ้ำเก็บเป็นขั้นตอน เช่น ลงข่าวจาก Word แนบเอกสารใน CMS และตรวจกติกาทั้งเว็บ", en: "Skills: repeated jobs are saved as steps, such as posting news from Word, attaching CMS documents and checking a rule across the whole site." },
      { th: "Agent publish ได้ถึง staging เท่านั้น การขึ้นเว็บจริงต้องให้เจ้าของเว็บอนุมัติ", en: "Agents may publish only to staging. Going live needs the site owner's approval." },
      { th: "ทดลองทำ agent ใน Copilot Studio ให้ทีมสื่อสารองค์กร ใช้ Webflow MCP กับกติกาชุดเดียวกัน ยังไม่ได้เปิดให้ทั้งทีมใช้", en: "A Copilot Studio agent for the communications team, using Webflow MCP and the same rules, is at the trial stage and not yet open to the team." },
    ],
    shots: [
      { file: "site-home.webp", width: 1440, height: 900, caption: { th: "หน้าแรก", en: "Home page" } },
      { file: "site-sections.webp", width: 1440, height: 872, caption: { th: "ส่วนทางเข้าเนื้อหาหลักของหน้าแรก", en: "Main content links further down the home page" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "OWNER", title: { th: "เจ้าของเว็บ", en: "Site owner" }, sub: { th: "สั่งงาน, อนุมัติ", en: "asks, approves" } },
        { at: [1, 0], tag: "AI", title: same("AI agents"), sub: same("Claude Code"), kind: "core" },
        { at: [2, 0], tag: "STAGING", title: same("Webflow"), sub: { th: "หน้าเว็บ, CMS", en: "pages, CMS" }, icon: "webflow" },
        { at: [3, 0], tag: "LIVE", title: { th: "เว็บจริง", en: "Live site" }, sub: { th: "ไทย, อังกฤษ", en: "Thai, English" }, icon: "webflow" },
        { at: [0, 1], tag: "SKILL", title: same("Skills"), sub: { th: "ขั้นตอนงานซ้ำ", en: "repeatable steps" } },
        { at: [1, 1], tag: "KNOW", title: same("Knowledge"), sub: { th: "กติกา, บันทึก", en: "rules, notes" }, kind: "store" },
        { at: [2, 1], tag: "CHECK", title: { th: "ตรวจรับ", en: "Review" }, sub: { th: "ทั้งสองภาษา", en: "both languages" } },
        { at: [3, 1], tag: "USER", title: { th: "ผู้เข้าชม", en: "Visitors" }, sub: { th: "เว็บสาธารณะ", en: "public site" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("REQUEST") },
        { from: [0, 1], to: [1, 1] },
        { from: [1, 1], to: [1, 0], label: same("READ") },
        { from: [1, 0], to: [2, 0], label: same("MCP") },
        { from: [2, 0], to: [2, 1], label: same("VERIFY") },
        { from: [2, 0], to: [3, 0], label: same("APPROVED") },
        { from: [3, 0], to: [3, 1], label: same("VIEW") },
      ],
    },
  },
];

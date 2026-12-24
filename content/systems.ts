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
  nodes: { at: Point; tag: string; title: L; sub: L; kind?: "core" | "external" | "store" }[];
  /** เส้นตรงแนวนอนหรือแนวตั้งเท่านั้น */
  edges: { from: Point; to: Point; label?: L; dashed?: boolean }[];
};

export type System = {
  slug: string;
  name: string;
  summary: L;
  /** ไฟล์ใน public/work */
  shots?: { file: string; width: number; height: number; caption: L }[];
  diagram?: Flow;
  /** ใช้แผนภาพ pipeline ของผลงานนี้ใน profile.ts แทน diagram */
  pipelineOf?: string;
};

const same = (text: string): L => ({ th: text, en: text });

export const systems: System[] = [
  {
    slug: "iam",
    name: "IAM",
    summary: {
      th: "ระบบกำหนดสิทธิ์เมนูของ back-office ให้สิทธิ์ผ่าน rule ตามโครงสร้างองค์กรแทนการ assign รายคน",
      en: "Menu permissions for the back-office systems, granted by org-structure rules instead of person by person.",
    },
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
    slug: "memo-online",
    name: "Memo Online",
    summary: {
      th: "ระบบขออนุมัติงบประมาณ ตรวจงบคงเหลือตั้งแต่ตอนกรอก และสร้างสายอนุมัติให้อัตโนมัติ (ภาพจากเวอร์ชันที่เขียนใหม่ด้วย Next.js)",
      en: "Budget requests and approval. It checks the remaining budget as the form is filled in and builds the approval line automatically. Shots are from the Next.js rewrite.",
    },
    shots: [
      { file: "memo-check.webp", width: 1600, height: 1248, caption: { th: "ตรวจงบทีละบรรทัด และบอกทันทีว่าพอหรือขาดเท่าไร", en: "Each line is checked against the budget, showing any shortfall" } },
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
    slug: "sap-document",
    name: "SAP Document",
    summary: {
      th: "Pipeline ออกใบแจ้งหนี้ ใบลดหนี้ และใบเสร็จจาก SAP อัตโนมัติ ตั้งแต่ robot ดึงข้อมูลจนถึงส่งเข้าระบบ billing ของคู่ค้า",
      en: "Automated invoices, credit notes and receipts from SAP, from the robot that retrieves the data to delivery into partner billing systems.",
    },
    pipelineOf: "sap-doc-pipeline",
  },
  {
    slug: "timesheet",
    name: "Timesheet (TMS)",
    summary: {
      th: "ระบบแบ่งสัดส่วนงานรายเดือนของแต่ละหน่วยงาน ลงถึงระดับผลิตภัณฑ์และประเทศ",
      en: "Each department splits its month of work by percentage, down to product and country.",
    },
    shots: [
      { file: "tms-chart.webp", width: 1600, height: 1220, caption: { th: "แก้สัดส่วนบนแผนผังได้โดยตรง ชื่อหน่วยงานและรายการถูกปิดไว้", en: "Percentages are edited directly on the chart. Unit and item names are covered" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "USER", title: { th: "หน่วยงาน", en: "Department" }, sub: { th: "กรอกรายเดือน", en: "monthly entry" } },
        { at: [1, 0], tag: "SPLIT", title: { th: "แบ่งสัดส่วน", en: "Allocation" }, sub: { th: "tree, chart", en: "tree, chart" }, kind: "core" },
        { at: [2, 0], tag: "API", title: { th: "ตรวจยอดรวม", en: "Validation" }, sub: { th: "ไม่เกิน 100%", en: "up to 100%" } },
        { at: [3, 0], tag: "DB", title: { th: "ข้อมูลรายเดือน", en: "Monthly data" }, sub: same("SQL Server"), kind: "store" },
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
    diagram: {
      nodes: [
        { at: [0, 0], tag: "REQ", title: { th: "ขอโอน", en: "Request" }, sub: { th: "เลือกทรัพย์สิน", en: "pick assets" } },
        { at: [1, 0], tag: "APPR", title: { th: "อนุมัติปล่อย", en: "Release" }, sub: { th: "สายอนุมัติต้นทาง", en: "sender approval" } },
        { at: [2, 0], tag: "USER", title: { th: "ผู้รับยืนยัน", en: "Acceptance" }, sub: { th: "ผู้ถือครองใหม่", en: "new holder" }, kind: "core" },
        { at: [3, 0], tag: "APPR", title: { th: "อนุมัติรับ", en: "Final approval" }, sub: { th: "สายอนุมัติปลายทาง", en: "receiver approval" } },
        { at: [2, 1], tag: "DB", title: { th: "ทะเบียนทรัพย์สิน", en: "Asset register" }, sub: { th: "sync รายวัน", en: "daily sync" }, kind: "store" },
        { at: [3, 1], tag: "ERP", title: same("SAP"), sub: { th: "ลงบัญชี", en: "posting" }, kind: "external" },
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
    diagram: {
      nodes: [
        { at: [0, 0], tag: "SALE", title: { th: "ใบสั่งขาย", en: "Sales order" }, sub: { th: "มีสายอนุมัติ", en: "with approval" } },
        { at: [1, 0], tag: "PLAN", title: { th: "แผนส่งของ", en: "Delivery plan" }, sub: { th: "สร้างอัตโนมัติ", en: "auto-created" } },
        { at: [2, 0], tag: "STOCK", title: { th: "เบิกสินค้า", en: "Stock issue" }, sub: { th: "ระบุ serial", en: "by serial no." }, kind: "core" },
        { at: [3, 0], tag: "DO", title: { th: "ใบส่งของ", en: "Delivery order" }, sub: { th: "ตัดสต็อก", en: "stock deducted" } },
        { at: [0, 1], tag: "BILL", title: same("Forwarder"), sub: { th: "ตรวจบิลขนส่ง", en: "freight billing" } },
        { at: [1, 1], tag: "SHIP", title: { th: "งานขนส่ง", en: "Freight job" }, sub: { th: "ต้นทุนราย job", en: "cost per job" } },
        { at: [2, 1], tag: "ERP", title: same("SAP"), sub: { th: "บัญชี", en: "accounting" }, kind: "external" },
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
    diagram: {
      nodes: [
        { at: [0, 0], tag: "HR", title: { th: "ข้อมูลพนักงาน", en: "HR data" }, sub: { th: "เข้า, ย้าย", en: "join, move" } },
        { at: [1, 0], tag: "FLOW", title: same("Cloud flow"), sub: same("Power Automate") },
        { at: [2, 0], tag: "API", title: same("Web API"), sub: { th: "สั่งงาน directory", en: "runs the changes" }, kind: "core" },
        { at: [3, 0], tag: "AD", title: same("Directory"), sub: same("Active Directory"), kind: "external" },
        { at: [1, 1], tag: "BATCH", title: { th: "งานลาออก", en: "Leaver job" }, sub: { th: "ทำงานรายวัน", en: "runs daily" } },
        { at: [2, 1], tag: "DB", title: { th: "ฐานข้อมูลสิทธิ์", en: "Access data" }, sub: { th: "ปิดการใช้งาน", en: "access closed" }, kind: "store" },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("EVENT") },
        { from: [1, 0], to: [2, 0], label: same("CALL") },
        { from: [2, 0], to: [3, 0], label: same("APPLY"), dashed: true },
        { from: [1, 1], to: [1, 0], label: same("LAST DAY") },
        { from: [2, 0], to: [2, 1], label: same("UPDATE") },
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
    shots: [
      { file: "name-card.webp", width: 390, height: 242, caption: { th: "นามบัตรของผมเอง ปิดโลโก้ QR และข้อมูลติดต่อไว้", en: "My own card, with the logo, QR code and contact details covered" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "USER", title: { th: "พนักงาน", en: "Employee" }, sub: { th: "เปิดนามบัตร", en: "opens the card" } },
        { at: [1, 0], tag: "WEB", title: same("E-Name Card"), sub: same(".NET, Kubernetes"), kind: "core" },
        { at: [2, 0], tag: "FILE", title: same("Blob Storage"), sub: { th: "ไฟล์ contact", en: "contact files" }, kind: "store" },
        { at: [3, 0], tag: "PHONE", title: { th: "มือถือผู้รับ", en: "Any phone" }, sub: { th: "บันทึกรายชื่อ", en: "saves contact" } },
        { at: [1, 1], tag: "SSO", title: same("Entra ID"), sub: { th: "บัญชีองค์กร", en: "work account" }, kind: "external" },
        { at: [2, 1], tag: "FLOW", title: same("Cloud flow"), sub: same("Power Automate") },
        { at: [3, 1], tag: "HR", title: { th: "ข้อมูลพนักงาน", en: "HR data" }, sub: { th: "ชื่อ, ตำแหน่ง", en: "name, position" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("OPEN") },
        { from: [1, 0], to: [2, 0], label: same("READ") },
        { from: [3, 0], to: [2, 0], label: same("SCAN QR") },
        { from: [1, 0], to: [1, 1], label: same("SIGN IN"), dashed: true },
        { from: [3, 1], to: [2, 1], label: same("EXPORT") },
        { from: [2, 1], to: [2, 0], label: same("WRITE") },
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
    shots: [
      { file: "intranet-home.webp", width: 1520, height: 622, caption: { th: "หน้าแรกและทางเข้าระบบงาน", en: "Home page and app launcher" } },
      { file: "intranet-calendar.webp", width: 1520, height: 510, caption: { th: "ปฏิทินองค์กร ปิดรายการประชุมภายในไว้", en: "Company calendar, with internal meetings covered" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "TEAM", title: { th: "ผู้ดูแลเนื้อหา", en: "Content team" }, sub: { th: "ไม่ต้องเขียนโค้ด", en: "no code needed" } },
        { at: [1, 0], tag: "APP", title: { th: "แอปจัดการ", en: "Admin app" }, sub: same("Power Apps") },
        { at: [2, 0], tag: "DB", title: same("Dataverse"), sub: { th: "ข่าว, เอกสาร", en: "news, documents" }, kind: "store" },
        { at: [3, 0], tag: "WEB", title: same("Power Pages"), sub: { th: "หน้าเว็บ", en: "web pages" }, kind: "core" },
        { at: [2, 1], tag: "FILE", title: same("SharePoint"), sub: { th: "สำเนาไฟล์", en: "file copies" }, kind: "external" },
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
    summary: {
      th: "เว็บไซต์องค์กรสองภาษาที่ย้ายจาก WordPress ขึ้น Webflow โดยทีมเจ้าของเนื้อหาแก้ไขเองได้",
      en: "Bilingual corporate website moved from WordPress to Webflow, where content owners make their own changes.",
    },
    shots: [
      { file: "site-home.webp", width: 1440, height: 900, caption: { th: "หน้าแรก ปิดโลโก้และชื่อบริษัทไว้", en: "Home page, with the logo and company name covered" } },
      { file: "site-services.webp", width: 1440, height: 900, caption: { th: "ส่วนทางเข้าเนื้อหาหลักของหน้าแรก", en: "Main content links further down the home page" } },
    ],
    diagram: {
      nodes: [
        { at: [0, 0], tag: "TEAM", title: { th: "เจ้าของเนื้อหา", en: "Content owner" }, sub: { th: "แก้เองได้", en: "self-service" } },
        { at: [1, 0], tag: "CMS", title: same("Collections"), sub: { th: "ข่าว, เอกสาร", en: "news, documents" }, kind: "core" },
        { at: [2, 0], tag: "WEB", title: same("Webflow"), sub: { th: "ไทย, อังกฤษ", en: "Thai, English" } },
        { at: [3, 0], tag: "USER", title: { th: "ผู้เข้าชม", en: "Visitors" }, sub: { th: "เว็บสาธารณะ", en: "public site" } },
      ],
      edges: [
        { from: [0, 0], to: [1, 0], label: same("EDIT") },
        { from: [1, 0], to: [2, 0], label: same("PUBLISH") },
        { from: [2, 0], to: [3, 0], label: same("VIEW") },
      ],
    },
  },
];

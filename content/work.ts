import type { L } from "./profile";
import { systems } from "./systems";

/**
 * ลำดับและกลุ่มของหน้า /work — หนึ่งบรรทัดต่อระบบ ให้กวาดตาจบในหน้าเดียว
 * รายละเอียดเต็มอยู่ที่ /work/<slug> (ข้อมูลใน systems.ts)
 */
export type WorkItem = {
  slug: string;
  /** บรรทัดเดียว บอกว่าระบบทำอะไร */
  line: L;
  /** slug ใน profile.projects ที่มีหน้าที่ ช่วงเวลา และผลที่ได้ของระบบนี้ */
  project?: string;
  /** แสดงในหน้าแรก */
  home?: boolean;
  /** ภาพที่ใช้ในหน้าแรก ถ้าไม่ใช่ภาพแรกของระบบ */
  cover?: string;
  /** ภาพกว้างที่ควรเริ่มครอปจากซ้าย */
  coverLeft?: boolean;
};

export const workGroups: { id: string; title: L; items: WorkItem[] }[] = [
  {
    id: "sap",
    title: { th: "SAP และเอกสาร", en: "SAP and documents" },
    items: [
      { slug: "sap-document", project: "sap-doc-pipeline", home: true, coverLeft: true, line: { th: "ออกใบแจ้งหนี้ ใบลดหนี้ และใบเสร็จจาก SAP อัตโนมัติ", en: "Issues invoices, credit notes and receipts from SAP automatically" } },
      { slug: "rpa", home: true, line: { th: "สั่งและติดตามงาน robot ที่ทำงานใน SAP", en: "Submits and tracks robot jobs that run in SAP" } },
      { slug: "sap-webservice", project: "sap-middleware", line: { th: "REST API กลางระหว่าง SAP กับระบบอื่น", en: "Shared REST API between SAP and other systems" } },
      { slug: "sap-lsmw", line: { th: "โหลด master data จำนวนมากเข้า SAP พร้อมตรวจผล", en: "Bulk-loads master data into SAP and checks the result" } },
    ],
  },
  {
    id: "identity",
    title: { th: "บัญชีและสิทธิ์", en: "Accounts and access" },
    items: [
      { slug: "iam", project: "iam-rewrite", home: true, line: { th: "ให้สิทธิ์เมนูตามโครงสร้างองค์กร พร้อมรายงานสำหรับ audit", en: "Grants menu access by org structure, with audit reports" } },
      { slug: "sso", project: "sso-platform", line: { th: "หน้า sign-in กลางด้วยบัญชี Microsoft Entra", en: "Shared sign-in with Microsoft Entra accounts" } },
      { slug: "account-lifecycle", project: "identity-automation", home: true, cover: "flow-resign.webp", line: { th: "เปิด แก้ และปิดบัญชีพนักงานอัตโนมัติ", en: "Opens, updates and closes staff accounts automatically" } },
      { slug: "mxnac", line: { th: "API จัดการบัญชีใน Active Directory", en: "API for managing Active Directory accounts" } },
    ],
  },
  {
    id: "business",
    title: { th: "ระบบงานภายใน", en: "Business systems" },
    items: [
      { slug: "memo-online", project: "budget-request", home: true, cover: "memo-list.webp", line: { th: "ขออนุมัติงบประมาณ ตรวจยอดคงเหลือตั้งแต่ตอนกรอก", en: "Budget approval that checks the balance as the form is filled in" } },
      { slug: "timesheet", line: { th: "แบ่งสัดส่วนงานรายเดือนของแต่ละหน่วยงาน", en: "Splits each unit's monthly work by product and country" } },
      { slug: "ams", project: "asset-management", line: { th: "ทรัพย์สินองค์กร ทั้งย้าย โอน ยืม และคืน", en: "Company assets: moves, transfers, loans and returns" } },
      { slug: "edi", project: "logistics-inventory", line: { th: "คลังสินค้าและขนส่ง จนถึงวางบิลและปิดเดือน", en: "Warehouse and logistics, through to billing and month end" } },
      { slug: "arm", line: { th: "ติดตามลูกหนี้รายเดือนและส่งเมลแจ้ง", en: "Monthly receivables follow-up with email notices" } },
      { slug: "erm", line: { th: "ทะเบียนความเสี่ยงองค์กรรายไตรมาส", en: "Quarterly corporate risk register" } },
      { slug: "express-net", line: { th: "รับแจ้งการชำระเงินจากธนาคารแล้วส่งต่อระบบที่เกี่ยวข้อง", en: "Takes payment notices from banks and passes them on" } },
    ],
  },
  {
    id: "automation",
    title: { th: "Automation และ Microsoft 365", en: "Automation and Microsoft 365" },
    items: [
      { slug: "power-automate", project: "enterprise-automation", line: { th: "ชุด flow ที่ sync ข้อมูลและเชื่อมระบบภายใน", en: "Flows that sync data and connect internal systems" } },
      { slug: "room-reservation", line: { th: "ดึงการจองห้องจาก Outlook ขึ้นจอหน้าห้อง", en: "Brings Outlook room bookings to the door displays" } },
      { slug: "mailcenter", line: { th: "คิวส่งอีเมลกลางของทุกระบบ", en: "Shared outgoing mail queue" } },
      { slug: "ethics-dashboard", line: { th: "ติดตามผลแบบทดสอบจรรยาบรรณตามหน่วยงาน", en: "Tracks ethics test results by unit" } },
      { slug: "crisis-response", line: { th: "แจ้งเหตุฉุกเฉินและให้พนักงานกดรับทราบบนมือถือ", en: "Emergency alerts that staff acknowledge on their phones" } },
      { slug: "key-initiative", line: { th: "อัปเดตความคืบหน้าโครงการบน SharePoint list เดิม", en: "Project progress updates on an existing SharePoint list" } },
    ],
  },
  {
    id: "web",
    title: { th: "เว็บไซต์", en: "Websites" },
    items: [
      { slug: "corporate-website", project: "corporate-website", home: true, cover: "site-sections.webp", line: { th: "เว็บบริษัทสองภาษาบน Webflow ย้ายมาจาก WordPress", en: "Bilingual company site on Webflow, moved from WordPress" } },
      { slug: "intranet", project: "employee-intranet", line: { th: "เว็บภายในสำหรับพนักงานบน Power Pages", en: "Staff site on Power Pages" } },
      { slug: "e-name-card", project: "e-name-card", line: { th: "นามบัตรดิจิทัล สแกน QR แล้วบันทึกได้ทันที", en: "Digital name cards saved by scanning a QR code" } },
    ],
  },
  {
    id: "ai",
    title: { th: "AI ในงานพัฒนา", en: "AI in development" },
    items: [
      { slug: "ai-development", line: { th: "ใช้ Claude Code กับ Obsidian, hook และ skill ในงานประจำวัน", en: "Claude Code with Obsidian, hooks and skills in daily work" } },
      { slug: "servicenow-change", line: { th: "ร่าง change จากสิ่งที่แก้จริง แล้วเปิดเป็น draft ใน ServiceNow", en: "Drafts change records from the real diff and opens them in ServiceNow" } },
      { slug: "backoffice-mcp", line: { th: "ให้ AI ค้นและอ่านฐานข้อมูลภายในได้โดยแก้ไขไม่ได้", en: "Lets AI search and read internal databases, never change them" } },
    ],
  },
];

export const workItems = workGroups.flatMap((group) => group.items);

// ทุกระบบต้องอยู่ในกลุ่มเดียวพอดี ไม่งั้นมีหน้าแต่ไม่มีทางเข้า หรือมีลิงก์แต่ไม่มีหน้า
const listed = workItems.map((item) => item.slug).sort().join();
if (listed !== systems.map((s) => s.slug).sort().join()) {
  throw new Error("content/work.ts and content/systems.ts list different systems");
}

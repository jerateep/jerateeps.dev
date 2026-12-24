import type { L, Locale } from "./profile";

/** ข้อความของตัว UI เอง (หัวข้อ, ปุ่ม, footer) — เนื้อหาตัวตนอยู่ใน profile.ts */
export const ui = {
  nav: {
    work: { th: "ผลงาน", en: "Work" },
    experience: { th: "ประสบการณ์", en: "Experience" },
    ai: { th: "AI", en: "AI" },
    contact: { th: "ติดต่อ", en: "Contact" },
  },
  sections: {
    about: { th: "เกี่ยวกับผม", en: "About" },
    experience: { th: "ประสบการณ์ทำงาน", en: "Experience" },
    projects: { th: "ผลงานที่ผ่านมา", en: "Selected work" },
    background: { th: "การศึกษาและคุณวุฒิ", en: "Education & credentials" },
    ai: { th: "AI ในกระบวนการทำงาน", en: "How I work with AI" },
    skills: { th: "ทักษะและเครื่องมือ", en: "Skills & tools" },
    contact: { th: "ติดต่อ", en: "Get in touch" },
  },
  aiLead: {
    th: "ใช้ Claude Code กับงานเกือบทุกขั้น โดยเก็บความรู้ของแต่ละระบบไว้ใน Obsidian เขียนงานซ้ำเป็น skill และให้ hook ตรวจก่อน commit กับ push",
    en: "I use Claude Code at almost every step. Knowledge about each system is kept in Obsidian, repeated work is written as skills, and hooks check things before commit and push.",
  },
  graphCaption: {
    th: "โครงสร้าง knowledge base จริงที่ใช้งานอยู่: 251 note เชื่อมกัน 508 link แบ่งเป็น 28 กลุ่มระบบ",
    en: "The live structure of the knowledge base: 251 notes and 508 links between them, clustered into 28 systems.",
  },
  graphLabel: {
    th: "แผนภาพ node และ link แสดงความเชื่อมโยงของ note ใน knowledge base",
    en: "A node-and-link diagram showing how notes in the knowledge base connect.",
  },
  projectsLead: {
    th: "ผลงานส่วนใหญ่เป็นระบบภายใน ดูภาพหน้าจอและ diagram ได้ที่หน้าผลงาน และยินดีลงรายละเอียดในการสัมภาษณ์",
    en: "Most of these are internal systems, with screenshots and diagrams on the Work page. Happy to discuss details in an interview.",
  },
  workLead: {
    th: "ระบบที่พัฒนาและดูแล แยกตามกลุ่มงาน กดชื่อระบบเพื่อดู diagram และภาพหน้าจอ",
    en: "Systems I build and look after, by area. Open one for its diagram and screenshots.",
  },
  workAll: { th: "ดูผลงานทั้งหมด", en: "See all work" },
  workAlso: {
    th: "ระบบอื่นที่ช่วยดูแล: เบิกค่าใช้จ่ายและเงินยืมทดรอง, approval portal กลาง, จัดสรร capacity ดาวเทียม และ middleware ปฏิทินกับ mailbox บน Microsoft 365",
    en: "Also supported: staff expenses and cash advances, the shared approval portal, satellite capacity allocation, and calendar and mailbox middleware on Microsoft 365.",
  },
  workUses: { th: "ใช้ทำอะไรบ้าง", en: "What I use it for" },
  workHow: { th: "การทำงาน", en: "How it works" },
  workNotes: { th: "รายละเอียด", en: "Details" },
  workResult: { th: "ผลที่ได้", en: "Results" },
  workShots: { th: "ภาพหน้าจอ", en: "Screenshots" },
  workGraph: { th: "คลังความรู้", en: "Knowledge base" },
  workNext: { th: "ระบบถัดไป", en: "Next" },
  factRole: { th: "หน้าที่", en: "Role" },
  factYear: { th: "ช่วงเวลา", en: "Period" },
  factStack: { th: "เทคโนโลยี", en: "Technology" },
  replay: { th: "เล่นลำดับการทำงานอีกครั้ง", en: "Replay the sequence" },
  openImage: { th: "เปิดภาพขนาดเต็ม", en: "Open full size" },
  aiAll: { th: "ดูวิธีทำงานกับ AI ทั้งหมด", en: "See how I work with AI" },
  education: { th: "การศึกษา", en: "Education" },
  // เป็นคอร์สและ badge ที่เรียนเพื่อประเมินว่าเอามาใช้กับงานได้ไหม ไม่ใช่ certification ที่สอบ — ห้ามเรียกว่าใบรับรอง
  certifications: { th: "การอบรมและ badge", en: "Training & badges" },
  googleCloud: { th: "Google Cloud", en: "Google Cloud" },
  googleCloudSummary: {
    th: "skill badge ด้าน Gemini, multi-agent, RAG, Document AI, Kubernetes และงานแพลตฟอร์มพื้นฐาน",
    en: "skill badges in Gemini, multi-agent, RAG, Document AI, Kubernetes and core platform work",
  },
  microsoftLearn: { th: "Microsoft Learn", en: "Microsoft Learn" },
  learnCourses: {
    th: "คอร์สสาย exam track ที่เรียนจบ",
    en: "Completed exam-track courses",
  },
  verifyAt: { th: "ตรวจสอบได้ที่", en: "Verify at" },
  languages: { th: "ภาษา", en: "Languages" },
  scrollHint: { th: "เลื่อนแนวนอนเพื่อดูภาพทั้งหมด", en: "Scroll horizontally to view the full diagram." },
  contactLead: {
    th: "ติดต่อทางอีเมลหรือ LinkedIn ได้เลย",
    en: "Email or LinkedIn is the best way to reach me.",
  },
  contactCta: { th: "ติดต่อผม", en: "Get in touch" },
  // ใช้คำว่า resume ไม่ใช่ CV — สาย IT ในไทยและฝั่งอเมริกาใช้ resume (สั้น 1–2 หน้า) ส่วน CV คือฉบับยาวแบบสายวิชาการ/ยุโรป
  previously: { th: "ก่อนหน้านี้:", en: "Previously:" },
  resumeKeyProjects: { th: "ผลงานหลัก", en: "Key projects" },
  resumeCore: { th: "ทักษะหลัก", en: "Core" },
  downloadTitle: { th: "กำลังดาวน์โหลด Resume", en: "Downloading resume" },
  downloadFallback: { th: "ถ้าไฟล์ไม่เริ่มดาวน์โหลดเอง", en: "If the download doesn't start," },
  downloadLink: { th: "กดที่นี่", en: "click here" },
  downloadBack: { th: "กลับหน้าหลัก", en: "Back to the main page" },
  resumePdf: { th: "ดาวน์โหลด Resume (PDF ภาษาอังกฤษ)", en: "Download resume (PDF)" },
  builtWith: {
    th: "เขียนด้วย Next.js และ Tailwind CSS และ deploy บน Vercel",
    en: "Built with Next.js and Tailwind CSS, deployed on Vercel",
  },
  skipToContent: { th: "ข้ามไปเนื้อหาหลัก", en: "Skip to main content" },
  switchLang: { th: "English", en: "ภาษาไทย" },
  switchLangLabel: { th: "Switch to English", en: "เปลี่ยนเป็นภาษาไทย" },
  themeToDark: { th: "เปลี่ยนเป็นโหมดมืด", en: "Switch to dark mode" },
  themeToLight: { th: "เปลี่ยนเป็นโหมดสว่าง", en: "Switch to light mode" },
} satisfies Record<string, L | Record<string, L>>;

/** หยิบข้อความตามภาษาปัจจุบัน */
export const t = (text: L, lang: Locale) => text[lang];

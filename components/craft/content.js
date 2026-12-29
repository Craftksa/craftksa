// CRAFT home — content layer.
// Site copy comes from these sources, with draft copy marked in place:
//   - English copy: components/ArchitecturalHero.js ("Approved Website Content")
//   - Arabic copy:  lib/siteTranslations.js, components/projectsData.js, lib/blogEntries.js

import { projects as projectSource } from "../projectsData";
import { getBlogEntries, getBlogPath } from "../../lib/blogEntries";

export const CONTACT = {
  phoneDisplay: "+966 55 536 4848",
  phoneHref: "https://wa.me/966555364848",
  email: "info@craftksa.com",
  portal: "https://app.craftksa.com/",
  website: "https://craftksa.com",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/craftksa/" },
    { label: "Instagram", href: "https://www.instagram.com/craftksa_/" },
  ],
};

// The Arabic service translations are pending editorial approval.
const SERVICES = [
  {
    id: "construction",
    en: {
      title: "Construction Works",
      body:
        "We deliver residential construction projects with a focus on structural integrity, precise execution, and quality workmanship. From foundation works to structural completion, every stage is carefully executed in accordance with approved specifications and construction standards.",
    },
    ar: {
      title: "الأعمال الإنشائية",
      body:
        "ننفّذ مشاريع الإنشاء السكنية مع التركيز على سلامة الهيكل الإنشائي ودقة التنفيذ وجودة الصنعة. وننفّذ كل مرحلة بعناية، من أعمال الأساسات حتى اكتمال الهيكل الإنشائي، وفقًا للمواصفات المعتمدة ومعايير البناء.",
    },
  },
  {
    id: "fit-out",
    en: {
      title: "Interior Fit-Out",
      body:
        "We provide interior fit-out services for residential spaces, combining quality materials, skilled craftsmanship, and attention to detail. Every element is carefully executed to create refined, functional interiors that reflect the project’s design vision.",
    },
    ar: {
      title: "التشطيبات الداخلية",
      body:
        "نقدّم خدمات التشطيبات الداخلية للمساحات السكنية، ونجمع فيها بين جودة المواد ومهارة التنفيذ والعناية بالتفاصيل. وننفّذ كل عنصر بعناية لتوفير مساحات داخلية راقية وعملية تعكس الرؤية التصميمية للمشروع.",
    },
  },
  {
    id: "project-management",
    en: {
      title: "Project Management",
      body:
        "We provide comprehensive project management services, covering project planning, cost control, engineering supervision, and contractor coordination. Our team oversees project progress, manages communication between all parties, and ensures that works are carried out in accordance with approved plans and project requirements.",
    },
    ar: {
      title: "إدارة المشاريع",
      body:
        "نقدّم خدمات متكاملة لإدارة المشاريع تشمل تخطيط المشروع، وضبط التكاليف، والإشراف الهندسي، وتنسيق أعمال المقاولين. ويتابع فريقنا تقدّم المشروع، ويدير التواصل بين جميع الأطراف، ويضمن تنفيذ الأعمال وفقًا للخطط المعتمدة ومتطلبات المشروع.",
    },
  },
];

function getServiceItems(locale) {
  return SERVICES.map(({ id, [locale]: copy }) => ({ id, ...copy }));
}

function journalEntries(locale) {
  return getBlogEntries(locale).map(({ slug, title, excerpt, date, publishedOn }) => ({
    slug, title, excerpt, date, publishedOn, href: getBlogPath(slug, locale),
  }));
}

function projectList(locale) {
  return projectSource.map((p) => ({
    slug: p.slug,
    name:
      locale === "ar"
        ? p.title.ar
        : p.detail?.heroOverlay?.title?.en ?? p.title.en,
    nameLang: locale === "ar" && p.title.ar === p.title.en ? "en" : undefined,
    location: p.detail?.location?.preview?.[locale] ?? p.detail?.location?.value?.[locale] ?? "",
    image: {
      src: p.image.src.replace("/images/", "/images_backup/"),
      alt: p.image.alt?.[locale] ?? "",
    },
  }));
}

export const CONTENT = {
  en: {
    locale: "en",
    dir: "ltr",
    switchLabel: "العربية",
    switchLang: "ar",
    nav: [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "services", label: "Expertise" },
      { id: "projects", label: "Projects" },
      { id: "blog", label: "Journal" },
    ],
    menu: "Menu",
    close: "Close",
    scenes: ["Home", "About Us", "Our Expertise", "Projects", "Journal", "Contact"],
    hero: {
      eyebrow: "Construction & Interior Fit-Out",
      title: ["Vision Beyond Today.", "Precision in Every Detail."],
    },
    about: {
      eyebrow: "About",
      statement:
        "CRAFT is a construction and fit-out company specializing in high-quality residential projects.",
      body:
        "From construction and interior fit-out to project management, we bring together technical expertise, precise execution, and attention to detail to deliver projects from inception to final handover.",
      facts: [
        { value: String(SERVICES.length).padStart(2, "0"), label: "Services" },
        { value: "09", label: "Projects" },
        { value: "02", label: "Riyadh · Al Qassim" },
      ],
    },
    expertise: { items: getServiceItems("en") },
    projects: {
      eyebrow: "Selected projects",
      previous: "Previous project",
      next: "Next project",
      list: projectList("en"),
    },
    journal: { entries: journalEntries("en") },
    contact: {
      eyebrow: "Contact",
      cta: "Start a project enquiry",
      portal: "Client portal",
      socialLabel: "Social media",
    },
  },
  ar: {
    locale: "ar",
    dir: "rtl",
    switchLabel: "English",
    switchLang: "en",
    nav: [
      { id: "home", label: "الرئيسية" },
      { id: "about", label: "من نحن" },
      { id: "services", label: "الخدمات" },
      { id: "projects", label: "المشاريع" },
      { id: "blog", label: "المدونة" },
    ],
    menu: "القائمة",
    close: "إغلاق",
    scenes: ["الرئيسية", "من نحن", "الخدمات", "المشاريع", "المدونة", "تواصل"],
    hero: {
      // Proposed Arabic Hero copy for visual review, pending approval.
      eyebrow: "الأعمال الإنشائية والتشطيبات الداخلية",
      title: ["رؤية تتجاوز الحاضر.", "دقة في كل تفصيل."],
    },
    about: {
      eyebrow: "من نحن",
      statement: "كرافت شركة متخصصة في أعمال الإنشاءات والتشطيبات الداخلية، مع التركيز على تنفيذ مشاريع سكنية عالية الجودة.",
      body: "من الأعمال الإنشائية والتشطيبات الداخلية إلى إدارة المشاريع، نجمع بين الخبرة الفنية ودقة التنفيذ والعناية بالتفاصيل، لتقديم المشاريع من بدايتها وحتى التسليم النهائي.",
      facts: [
        { value: String(SERVICES.length).padStart(2, "0"), label: "الخدمات" },
        { value: "09", label: "المشاريع" },
        { value: "02", label: "الرياض · القصيم" },
      ],
    },
    expertise: { items: getServiceItems("ar") },
    projects: {
      eyebrow: "المشاريع",
      previous: "المشروع السابق",
      next: "المشروع التالي",
      list: projectList("ar"),
    },
    journal: { entries: journalEntries("ar") },
    contact: {
      eyebrow: "تواصل",
      cta: "تواصل",
      portal: "تتبع التنفيذ",
      socialLabel: "وسائل التواصل الاجتماعي",
    },
  },
};

export const SCENE_IDS = ["home", "about", "services", "projects", "blog", "contact"];

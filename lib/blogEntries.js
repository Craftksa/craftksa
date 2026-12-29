import { DEFAULT_LOCALE, resolveLocale } from "./siteLocale.js";
import { leedInteriorFitOutArticle } from "./leedInteriorFitOutArticle.js";

const openingAr = "في قطاع الإنشاءات، نادرًا ما تبدأ تأخيرات المشاريع في موقع العمل، بل تبدأ من جدول زمني غير مُحكم.";
const openingEn = "In the construction sector, project delays rarely begin on site. They begin with a poorly structured schedule.";

// Newest first.
export const blogEntries = [
  leedInteriorFitOutArticle,
  {
    slug: "project-control-scheduling",
    publishedOn: "2026-03-31",
    image: {
      src: "/assets/images/blog01.webp",
      alt: {
        ar: "صورة توضيحية لمحتوى مقال الجدولة والتحكم بالمشروع",
        en: "Illustration for the article on scheduling and project control",
      },
    },
    copy: {
      ar: {
        title: "مخطط التحكم بالمشروع: لماذا تحدد الجدولة نجاح المشاريع الإنشائية",
        excerpt: openingAr,
        content: [
          openingAr,
          "الجدول الزمني للمشروع ليس مجرد تسلسل زمني للأنشطة، بل هو الإطار الذي ينظّم تفاعل أعمال التصميم والتوريد والتنفيذ عبر كامل دورة حياة المشروع.",
          "عند إعداد الجدولة بشكل صحيح، يصبح المسار الحرج واضحًا، وتتحدد تسلسلات الأعمال، وتتوافق عمليات التوريد مع تقدم الموقع، ويفهم جميع الأطراف توقيت أعمالهم وترابطها.",
          "أما في غياب هذا التنظيم، فغالبًا ما تواجه المشاريع تداخلًا بين الأعمال، وتوقف الفرق، وتأخر المواد، وسلسلة من الاضطرابات التي تؤثر سريعًا على الإنتاجية في الموقع.",
          "هذه التحديات نادرًا ما تكون نتيجة ضعف في التنفيذ، بل غالبًا ما تعود إلى قصور في التخطيط وضعف في التحكم بالجدول الزمني.",
          "ولهذا، تبدأ إدارة المشاريع الاحترافية بإعداد جدول أساسي واقعي، يتبعه مراقبة مستمرة، وتنسيق فعّال، وتحديثات مستمرة مع تقدم المشروع.",
          "في المشاريع الإنشائية المعقدة، لا يقتصر إدارة الوقت على الالتزام بالمواعيد النهائية، بل يتعلق بتنظيم مئات الأنشطة المترابطة ضمن عملية تنفيذ منضبطة وقابلة للتنبؤ.",
          "لأن إدارة الوقت في المشاريع الإنشائية… هي إدارة المشروع بحد ذاتها.",
        ],
      },
      en: {
        reviewStatus: "draft",
        title: "Project Control Plan: Why Scheduling Determines the Success of Construction Projects",
        excerpt: openingEn,
        content: [
          openingEn,
          "A project schedule is more than a sequence of activities over time. It is the framework that coordinates how design, procurement, and execution interact throughout the project lifecycle.",
          "When the schedule is prepared correctly, the critical path becomes clear, the sequence of work is defined, procurement is aligned with progress on site, and all parties understand when their work must take place and how it depends on the work of others.",
          "Without this structure, projects often experience overlapping work, idle crews, delays in material deliveries, and a series of disruptions that quickly reduce on-site productivity.",
          "These challenges rarely arise from poor execution. More often, they stem from shortcomings in planning and weak schedule control.",
          "That is why professional project management begins with a realistic baseline schedule, followed by continuous monitoring, effective coordination, and ongoing updates as the project progresses.",
          "On complex construction projects, time management goes beyond meeting deadlines. It involves organizing hundreds of interdependent activities within a disciplined and predictable execution process.",
          "Because managing time in construction projects… is managing the project itself.",
        ],
      },
    },
  },
];

export const journalLabels = {
  en: {
    title: "Journal",
    read: "Read article",
    published: "Published",
  },
  ar: {
    title: "المدونة",
    read: "اقرأ المقال",
    published: "تاريخ النشر",
  },
};

export function getBlogEntries(locale = "ar") {
  return blogEntries.map((entry) => ({
    slug: entry.slug,
    publishedOn: entry.publishedOn,
    ...getLocalizedBlogCopy(entry, locale),
    date: formatBlogDate(entry, locale),
    image: { src: entry.image.src, alt: entry.image.alt[locale] },
  }));
}

export function getBlogEntryBySlug(slug) {
  return blogEntries.find((entry) => entry.slug === slug) ?? null;
}

export function getBlogPath(slug, locale) {
  const language = resolveLocale(locale);
  return `/blog/${slug}${language === DEFAULT_LOCALE ? "" : `?lang=${language}`}`;
}

export function getLocalizedBlogCopy(entry, locale) {
  return { ...entry.copy[locale], locale };
}

export function formatBlogDate(entry, locale) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, { dateStyle: "long", timeZone: "UTC" })
    .format(new Date(entry.publishedOn));
}


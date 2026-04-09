export const sharedPageMenu = {
  en: {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/projects", label: "Projects" },
    ],
  },
  ar: {
    title: "استكشف",
    links: [
      { href: "/", label: "الرئيسية" },
      { href: "/services", label: "الخدمات" },
      { href: "/projects", label: "المشاريع" },
    ],
  },
};

export const premiumIntroContent = {
  en: {
    intro: "Follow every stage of execution... from anywhere, at any time",
    cta: "Track Progress",
    direction: "ltr",
  },
  ar: {
    intro: "تابع جميع مراحل التنفيذ من أي مكان وفي كل وقت",
    cta: "تتبع التنفيذ",
    direction: "rtl",
  },
};

export const homeContent = {
  en: {
    arrows: {
      previous: "Previous section",
      next: "Next section",
    },
    contact: {
      title: "Contact",
      phone: "+966 55 536 4848",
      email: "info@craftksa.com",
      website: "craftksa.com",
    },
    about: {
      title: "About Us",
      heading: "Guiding every project with structured oversight and a clear, purposeful vision",
      body:
        "Craft was established to provide owners with disciplined project leadership grounded in integrity, clarity, and precise coordination. We focus on understanding the client's goals and ensuring that every requirement, specification, and decision is managed with accuracy and professionalism.",
      more: "More",
      less: "Less",
    },
    blog: {
      title: "Blog",
      articleTitle: "Sample article title",
      excerpt: "Sample excerpt text for a future blog article will appear here.",
    },
    menu: {
      title: "Explore",
      links: [
        { href: "/", label: "Home" },
        { href: "#", label: "Blog" },
        { href: "/services", label: "Services" },
        { href: "/projects", label: "Projects" },
      ],
    },
    controls: {
      enter: "Enter",
      reorderCards: "Reorder cards",
      toggleCards: "Hide or show cards",
    },
  },
  ar: {
    arrows: {
      previous: "القسم السابق",
      next: "القسم التالي",
    },
    contact: {
      title: "تواصل",
      phone: "راسلنا واتساب",
      email: "راسلنا بالبريد",
      website: "زوروا موقعنا",
    },
    about: {
      title: "من نحن",
      heading:
        "كرافت شركة متخصصة في إدارة المشاريع السكنية الخاصة.\n\nنستلم المشروع من البداية إلى التسليم، ونتولى تنسيق جميع الأطراف وإدارة التنفيذ.",
      body:
        "كرافت شركة متخصصة في إدارة المشاريع السكنية الخاصة، نقدم قيادة منهجية دقيقة تغطي جميع مراحل المشروع من التخطيط حتى التسليم، عبر تنسيق وإدارة جميع الأطراف لتحقيق تنفيذ متكامل وفق معايير عالية، مع إشراف مستمر، وضبط دقيق للتفاصيل.",
      more: "المزيد",
      less: "أقل",
    },
    blog: {
      title: "المدونة",
      articleTitle: "عنوان مقال تجريبي",
      excerpt: "سيظهر هنا لاحقًا وصف قصير لمقال من سطرين داخل كارد المدونة.",
    },
    menu: {
      title: "استكشف",
      links: [
        { href: "/", label: "الرئيسية" },
        { href: "#", label: "المدونة" },
        { href: "/services", label: "الخدمات" },
        { href: "/projects", label: "المشاريع" },
      ],
    },
    controls: {
      enter: "استكشف أكثر",
      reorderCards: "إعادة ترتيب البطاقات",
      toggleCards: "إخفاء البطاقات أو إظهارها",
    },
  },
};

export function getLocalizedValue(value, language) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[language] ?? value.ar ?? value.en ?? "";
  }

  return value;
}

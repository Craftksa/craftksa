export const DEFAULT_LOCALE = process.env.NEXT_PUBLIC_CRAFT_DEFAULT_LOCALE === "en" ? "en" : "ar";

export function resolveLocale(locale) {
  return locale === "en" || locale === "ar" ? locale : DEFAULT_LOCALE;
}

export function homePath(locale) {
  return locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
}

const homeCopy = {
  ar: {
    title: "كرافت",
    description: "كرافت شركة متخصصة في إدارة المشاريع السكنية الخاصة.",
  },
  en: {
    title: "CRAFT — Construction & Interior Fit-Out",
    description:
      "CRAFT is a construction and fit-out company specializing in high-quality residential projects.",
  },
};

export function homeMetadata(locale) {
  return {
    ...homeCopy[locale],
    alternates: { canonical: homePath(locale), languages: { ar: homePath("ar"), en: homePath("en") } },
  };
}

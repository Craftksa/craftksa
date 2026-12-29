import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import JournalArticlePage from "../../../components/JournalArticlePage";
import { resolveLocale } from "../../../lib/siteLocale";
import {
  blogEntries, formatBlogDate, getBlogEntryBySlug, getBlogPath, getLocalizedBlogCopy, journalLabels,
} from "../../../lib/blogEntries";

const pageStyles = fs.readFileSync(
  path.join(process.cwd(), "app", "internal-pages.css"),
  "utf8"
);

export function generateStaticParams() {
  return blogEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params, searchParams }) {
  const { slug } = await params;
  const entry = getBlogEntryBySlug(slug);
  const locale = resolveLocale((await searchParams).lang);
  const labels = journalLabels[locale];

  if (!entry) {
    return { title: `Craft | ${labels.title}` };
  }

  const copy = getLocalizedBlogCopy(entry, locale);
  return {
    title: `Craft | ${copy.title}`,
    description: copy.excerpt,
  };
}

export default async function BlogArticlePage({ params, searchParams }) {
  const { slug } = await params;
  const entry = getBlogEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const locale = resolveLocale((await searchParams).lang);
  const labels = journalLabels[locale];
  const copy = getLocalizedBlogCopy(entry, locale);

  return (
    <>
      <style>{pageStyles}</style>
      <JournalArticlePage locale={locale} alternatePath={getBlogPath(slug, locale === "ar" ? "en" : "ar")}>
        <article className="internal-blog-article">
          <p className="internal-blog-date">
            <span>{labels.published}</span>
            <time dateTime={entry.publishedOn}>{formatBlogDate(entry, locale)}</time>
          </p>
          <div className="internal-blog-copy" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
            <h1>{copy.title}</h1>
            {copy.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </article>
      </JournalArticlePage>
    </>
  );
}

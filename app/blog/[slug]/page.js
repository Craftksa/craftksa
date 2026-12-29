import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArticleBody from "../../../components/ArticleBody";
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
    title: copy.metaTitle ?? `Craft | ${copy.title}`,
    description: copy.metaDescription ?? copy.excerpt,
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
            {entry.image.showInArticle && (
              <Image
                className="internal-blog-image"
                src={entry.image.src}
                alt={entry.image.alt[locale]}
                width={entry.image.width}
                height={entry.image.height}
                sizes="(max-width: 899px) 100vw, 60rem"
                priority
              />
            )}
            <ArticleBody
              content={copy.content}
              references={entry.references}
              referencesTitle={copy.referencesTitle}
              referencesNote={copy.referencesNote}
            />
          </div>
        </article>
      </JournalArticlePage>
    </>
  );
}

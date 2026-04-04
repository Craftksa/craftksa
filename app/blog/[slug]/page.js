import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogEntries, getBlogEntryBySlug } from "../../../lib/blogEntries";

const blogPageStyles = fs.readFileSync(
  path.join(process.cwd(), "app", "blog-page.css"),
  "utf8"
);

const projectsPageStyles = fs.readFileSync(
  path.join(process.cwd(), "app", "projects-page.css"),
  "utf8"
);

function splitTitle(title = "") {
  const [lead, ...rest] = title.split(":");
  const restText = rest.join(":").trim();

  const restWords = restText.split(/\s+/).filter(Boolean);
  const midpoint = Math.ceil(restWords.length / 2);

  if (!rest.length) {
    return {
      lead: title,
      restLines: [],
    };
  }

  return {
    lead: `${lead.trim()}:`,
    restLines: [
      restWords.slice(0, midpoint).join(" "),
      restWords.slice(midpoint).join(" "),
    ].filter(Boolean),
  };
}

function splitArticleContent(paragraphs = []) {
  const intro = paragraphs[0] ?? "";
  const teaser = paragraphs[1] ?? "";
  const remaining = paragraphs.slice(2);
  const midpoint = Math.ceil(remaining.length / 2);

  return {
    intro,
    teaser,
    firstChunk: remaining.slice(0, midpoint),
    secondChunk: remaining.slice(midpoint),
  };
}

export function generateStaticParams() {
  return blogEntries.map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({ params }) {
  const entry = getBlogEntryBySlug(params.slug);

  if (!entry) {
    return {
      title: "Craft | Blog",
      description: "Craft blog article",
    };
  }

  return {
    title: `Craft | ${entry.title}`,
    description: entry.content[0],
  };
}

export default function BlogArticlePage({ params }) {
  const entry = getBlogEntryBySlug(params.slug);

  if (!entry) {
    notFound();
  }

  const { intro, teaser, firstChunk, secondChunk } = splitArticleContent(entry.content);
  const { lead, restLines } = splitTitle(entry.title);

  return (
    <>
      <style>{projectsPageStyles}</style>
      <style>{blogPageStyles}</style>

      <main className="case-study-overlay blog-case-study-overlay is-arabic" lang="ar" dir="rtl">
        <Link href="/blog" className="case-study-close blog-case-study-back" aria-label="العودة إلى مقالات كرافت">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </Link>

        <div className="case-study-scroll blog-case-study-scroll" dir="rtl" lang="ar">
          <div className="case-study-track" lang="ar">
            <section className="case-study-panel case-study-hero-panel" lang="ar">
              <div className="case-study-meta">
                <span className="case-study-section-label">مقالات كرافت</span>
                <h1 className="case-study-title" id="blogArticleTitle">
                  <span className="blog-case-study-title-lead">{lead}</span>
                  {restLines.length ? (
                    <span className="blog-case-study-title-rest">
                      {restLines.map((line) => (
                        <span className="blog-case-study-title-line" key={line}>
                          {line}
                        </span>
                      ))}
                    </span>
                  ) : null}
                </h1>
                {intro ? <p className="case-study-intro">{intro}</p> : null}
                {teaser ? <p className="blog-case-study-teaser">{teaser}</p> : null}

                <div className="case-study-info-grid blog-case-study-info-grid">
                  {entry.date ? (
                    <article className="case-study-info-item blog-case-study-date-item">
                      <div className="case-study-info-copy">
                        <h2>تاريخ النشر</h2>
                        <p className="blog-case-study-date-value">{entry.date}</p>
                      </div>
                    </article>
                  ) : null}
                </div>
              </div>

              {entry.image?.src ? (
                <div className="case-study-hero-media">
                  <div className="case-study-hero-frame">
                    <Image
                      src={entry.image.src}
                      alt={entry.image.alt ?? ""}
                      fill
                      priority
                      sizes="(max-width: 900px) 100vw, 52vw"
                      className="case-study-image"
                      quality={90}
                    />
                  </div>
                </div>
              ) : null}
            </section>

            <section className="case-study-panel blog-case-study-editorial-panel" lang="ar">
              {firstChunk.length > 0 ? (
                <div className="case-study-copy-flow" lang="ar" dir="rtl">
                  <span className="case-study-section-label">المقال</span>
                  {firstChunk.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}

              {secondChunk.length > 0 ? (
                <div className="case-study-copy-flow case-study-copy-flow-strong" lang="ar" dir="rtl">
                  <span className="case-study-section-label">استكمال المقال</span>
                  {secondChunk.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

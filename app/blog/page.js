import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import SiteLogo from "../../components/SiteLogo";
import { getBlogEntries } from "../../lib/blogEntries";

export const metadata = {
  title: "Craft | Blog",
  description: "Craft blog",
};

const pageStyles = fs.readFileSync(
  path.join(process.cwd(), "app", "blog-page.css"),
  "utf8"
);

export default function BlogPage() {
  const entries = getBlogEntries();

  return (
    <>
      <style>{pageStyles}</style>
      <SiteLogo />

      <main className="blog-shell" lang="ar" dir="rtl">
        <div className="blog-frame">
          <header className="blog-header">
            <h1 className="blog-title">مقالات كرافت</h1>
          </header>

          {entries.length === 0 ? (
            <section className="blog-empty" aria-live="polite">
              <div className="blog-empty-copy">
                <p className="blog-empty-title">لا توجد مقالات بعد</p>
                <p className="blog-empty-text">
                  سيتم عرض المقالات هنا تلقائيًا عند إضافة بيانات حقيقية إلى مصدر المحتوى.
                </p>
              </div>
            </section>
          ) : (
            <section className="blog-track-wrap" aria-label="Craft articles">
              <div className="blog-track">
                {entries.map((entry, index) => {
                  const previewText = entry.summary ?? entry.content?.[1] ?? entry.content?.[0] ?? "";

                  const articleBody = (
                    <article className="blog-article">
                      {entry.image?.src ? (
                        <div className="blog-article-media">
                          <Image
                            src={entry.image.src}
                            alt={entry.image.alt ?? ""}
                            fill
                            sizes="(max-width: 900px) 100vw, 58vw"
                            className="blog-article-image"
                            quality={86}
                            priority={index === 0}
                            loading={index === 0 ? "eager" : "lazy"}
                          />
                        </div>
                      ) : null}

                      <div className="blog-article-copy">
                        {(entry.date || entry.meta) && (
                          <div className="blog-meta">
                            {entry.date ? <span>{entry.date}</span> : null}
                            {entry.meta ? <span>{entry.meta}</span> : null}
                          </div>
                        )}

                        {entry.title ? <h2 className="blog-article-title">{entry.title}</h2> : null}
                        {previewText ? (
                          <p className="blog-article-summary">{previewText}</p>
                        ) : null}
                      </div>
                    </article>
                  );

                  return (
                    <div className="blog-slide" key={entry.slug ?? entry.id}>
                      {entry.slug ? <Link href={`/blog/${entry.slug}`}>{articleBody}</Link> : articleBody}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

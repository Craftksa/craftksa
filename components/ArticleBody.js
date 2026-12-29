// Renders article content: plain strings are paragraphs; [n] becomes a link to reference n.
function withCitations(text) {
  return text.split(/(\[\d+\])/).map((part, index) => {
    const number = /^\[(\d+)\]$/.exec(part)?.[1];
    return number ? (
      <sup key={index}><a href={`#ref-${number}`}>{number}</a></sup>
    ) : part;
  });
}

function Block({ block }) {
  if (typeof block === "string") return <p>{withCitations(block)}</p>;
  if (block.type === "h2") return <h2>{block.text}</h2>;
  if (block.type === "h3") return <h3>{block.text}</h3>;
  return (
    <div className="internal-blog-table">
      <table>
        <thead>
          <tr>{block.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map(([first, ...cells], row) => (
            <tr key={row}>
              <th scope="row">{first}</th>
              {cells.map((cell, index) => <td key={index}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleBody({ content, references, referencesTitle, referencesNote }) {
  return (
    <>
      {content.map((block, index) => <Block key={index} block={block} />)}
      {references && (
        <section className="internal-blog-references">
          <h2>{referencesTitle}</h2>
          <p>{referencesNote}</p>
          <ol>
            {references.map(({ lang = "en", text, title, site, href }, index) => (
              <li key={href} id={`ref-${index + 1}`}>
                <span lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
                  {text} <cite>{title}</cite>.{" "}
                  <a href={href} target="_blank" rel="noopener noreferrer">{site}</a>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}

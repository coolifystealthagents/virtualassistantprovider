import { Fragment } from 'react';
import { Footer, Header, JsonLd } from '../components';
import Image from 'next/image';
import type { ArticleBanner, EditorialSection, Publication } from '../publication-manifest';
import { ArticleToc, type TocItem } from './ArticleToc';

const baseUrl = 'https://virtualassistantprovider.com';
const formatDate = (date: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const external = /^https?:\/\//.test(link[2]);
      return <a key={index} href={link[2]} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{link[1]}</a>;
    }
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function SectionBody({ section }: { section: EditorialSection }) {
  return (
    <>
      {section.paragraphs.map((paragraph) => <p key={paragraph}>{renderInline(paragraph)}</p>)}
      {section.subheadings?.map((subheading) => (
        <div key={subheading.id}>
          <h3 id={subheading.id}>{subheading.heading}</h3>
          <p>{renderInline(subheading.body)}</p>
        </div>
      ))}
      {section.blocks?.map((block, index) => {
        if (block.type === 'paragraph') return <p key={`p-${index}`}>{renderInline(block.text)}</p>;
        if (block.type === 'table') {
          return (
            <div className="va-art-table-wrap" key={`table-${index}`}>
              <table>
                {block.caption ? <caption>{block.caption}</caption> : null}
                <thead>
                  <tr>{block.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <ul className="va-art-checklist" key={`list-${index}`}>
            {block.items.map((item) => <li key={item}>{renderInline(item)}</li>)}
          </ul>
        );
      })}
    </>
  );
}

function OwnerBanner({ banner, slot }: { banner: ArticleBanner; slot: 'top' | 'middle' | 'bottom' }) {
  return (
    <aside className="va-art-banner" data-article-banner={slot} data-banner-slot={slot} aria-label={`${banner.heading} call to action`}>
      <div className="va-art-banner-panel">
        <div>
          <p className="va-art-banner-eyebrow">{banner.eyebrow}</p>
          <h2>{banner.heading}</h2>
          <p>{banner.body}</p>
        </div>
        <a className="va-art-banner-cta" data-banner-cta="true" href={banner.ctaHref}>{banner.ctaLabel}</a>
      </div>
    </aside>
  );
}

function OwnerToc({ items }: { items: readonly TocItem[] }) {
  return (
    <ol className="va-art-toc-list">
      {items.map((item) => <li key={item.id} data-level={item.level}><a href={`#${item.id}`}>{item.label}</a></li>)}
    </ol>
  );
}

export function EditorialArticle({ post, children }: { post: Publication; children?: React.ReactNode; sectionContent?: Readonly<Record<string, React.ReactNode>> }) {
  const owner = post.layout === 'owner';
  const path = `/${post.kind}/${post.slug}`;
  const topBanner = owner ? post.banners?.top : undefined;
  const middleBanner = owner ? post.banners?.middle : undefined;
  const bottomBanner = owner ? post.banners?.bottom : undefined;
  const intro = owner ? post.intro : undefined;
  const faq = owner ? post.faq : undefined;
  const related = owner ? post.related : undefined;
  const toc: TocItem[] = post.sections.flatMap((section) => [
    { id: section.id, label: section.heading, level: 2 as const },
    ...(section.subheadings?.map((subheading) => ({ id: subheading.id, label: subheading.heading, level: 3 as const })) ?? []),
  ]);
  const middleSectionIndex = post.sections.length > 1
    ? Math.min(Math.max(1, Math.ceil(post.sections.length / 2) - 1), post.sections.length - 2)
    : 0;
  if (owner) {
    if (post.faq?.length) toc.push({ id: 'faq-heading', label: 'FAQ', level: 2 });
  } else {
    toc.push(
      { id: 'article-sources', label: 'Sources', level: 2 },
      { id: 'article-next-step', label: 'Turn the reading into a role brief', level: 2 },
    );
  }
  const schema = {
    '@context': 'https://schema.org',
    '@type': post.kind === 'research' ? 'Report' : 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.updated ?? post.published,
    mainEntityOfPage: `${baseUrl}${path}`,
    image: `${baseUrl}${post.heroImage}`,
    author: { '@type': 'Organization', name: 'Virtual Assistant Provider' },
    publisher: { '@type': 'Organization', name: 'Virtual Assistant Provider', url: baseUrl },
    citation: post.sources.map((source) => source.href),
    hasPart: toc.map((item, index) => ({ '@type': 'WebPageElement', position: index + 1, name: item.label, url: `${baseUrl}${path}#${item.id}` })),
  };

  return (
    <>
      <Header />
      <main className="va-page va-art" id="main-content">
        <JsonLd data={schema} />

        <header className="va-art-hero owner-split-hero">
          <div className="va-art-hero-bg" aria-hidden="true" />
          <div className="va-container va-art-hero-grid">
            <div className="va-art-hero-copy">
              <div className="va-crumbs"><a href="/">Home</a><span>/</span><a href={`/${post.kind}`}>{post.kind === 'blog' ? 'Blog' : 'Research'}</a><span>/</span><span>{post.topic}</span></div>
              <p className="va-eyebrow">{post.topic}</p>
              <h1>{post.title}</h1>
              <p className="va-art-deck">{post.description}</p>
              <div className="va-art-byline">
                <span>Published <time dateTime={post.published}>{formatDate(post.published)}</time></span>
                {post.updated ? <span>Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></span> : null}
                <span>{post.readingMinutes} minute read</span>
              </div>
            </div>
            <figure className="va-art-hero-media">
              <Image id="article-hero-image" src={post.heroImage} alt={post.heroAlt} width={1200} height={630} sizes="(max-width: 980px) 100vw, 40vw" priority unoptimized={post.heroImage.endsWith('.svg')} />
            </figure>
          </div>
        </header>

        {owner ? (
          <div className="va-container va-art-mobile">
            <details className="va-art-toc-details">
              <summary>Table of contents</summary>
              <nav aria-label="Mobile table of contents"><OwnerToc items={toc} /></nav>
            </details>
          </div>
        ) : (
          <div className="va-container va-art-mobile"><ArticleToc items={toc} /></div>
        )}

        <div className="va-container va-art-layout">
          <article className="va-art-prose" data-article-body>
            {intro?.length ? intro.map((paragraph) => <p key={paragraph}>{renderInline(paragraph)}</p>) : null}

            {topBanner ? <OwnerBanner banner={topBanner} slot="top" /> : null}

            {post.sections.map((section, index) => (
              <Fragment key={section.id}>
                <section aria-labelledby={section.id}>
                  <h2 id={section.id}>{section.heading}</h2>
                  <SectionBody section={section} />
                </section>
                {index === middleSectionIndex && middleBanner ? <OwnerBanner banner={middleBanner} slot="middle" /> : null}
              </Fragment>
            ))}

            {children}

            {faq?.length ? (
              <section id="faq" aria-labelledby="faq-heading">
                <h2 id="faq-heading">FAQ</h2>
                {faq.map((item) => (
                  <div className="va-art-faq" key={item.question}>
                    <h3>{item.question}</h3>
                    <p>{renderInline(item.answer)}</p>
                  </div>
                ))}
              </section>
            ) : null}

            {bottomBanner ? <OwnerBanner banner={bottomBanner} slot="bottom" /> : null}

            <section className="va-art-sources" aria-labelledby="article-sources">
              <h2 id="article-sources">{owner ? 'References' : 'Sources'}</h2>
              {owner ? null : <p>Open the original publisher and confirm the current version, definition, and scope before using a source for a business decision.</p>}
              <ol>{post.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ol>
            </section>

            {owner ? null : (
              <section className="va-art-next" aria-labelledby="article-next-step">
                <p className="va-eyebrow">The next useful step</p>
                <h2 id="article-next-step">Turn the reading into a role brief.</h2>
                <p>Bring the recurring tasks, tools, schedule, access limits, and owner-only decisions. Start with one work sample and one clear review path.</p>
                <a className="va-btn" href="/contact-us">Plan a Philippines-based role ↗</a>
              </section>
            )}
          </article>

          {owner ? (
            <aside className="va-art-sidebar" data-article-sidebar aria-label="Article navigation and resources">
              <div className="va-art-sticky">
                <div className="va-art-toc">
                  <nav aria-label="Table of contents">
                    <h2>On this page</h2>
                    <OwnerToc items={toc} />
                  </nav>
                </div>
                <section className="va-art-module va-art-consult">
                  <h2>Talk through your workflow</h2>
                  <p>See where a trained assistant can take the cleanup queue off your plate.</p>
                  <a className="va-art-side-cta" data-sidebar-cta="true" href="/contact-us">Plan the role <span aria-hidden="true">↗</span></a>
                </section>
                {related?.length ? (
                  <section className="va-art-module va-art-related">
                    <h2>Related articles</h2>
                    <ul>{related.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul>
                  </section>
                ) : null}
              </div>
            </aside>
          ) : (
            <aside className="va-art-sidebar" aria-label="Article navigation and resources">
              <div className="va-art-sticky">
                <ArticleToc items={toc} />
                <section className="va-art-module">
                  <h2>Article details</h2>
                  <dl>
                    <div><dt>Publisher</dt><dd>Virtual Assistant Provider</dd></div>
                    <div><dt>Topic</dt><dd>{post.topic}</dd></div>
                    <div><dt>Reviewed</dt><dd>{formatDate(post.updated ?? post.published)}</dd></div>
                  </dl>
                </section>
                <section className="va-art-module">
                  <h2>Related service</h2>
                  <a href={post.relatedService.href}>{post.relatedService.label} ↗</a>
                </section>
                <section className="va-art-module">
                  <h2>Related resource</h2>
                  <a href={post.relatedResource.href}>{post.relatedResource.label} ↗</a>
                </section>
                <a className="va-art-side-cta" href="/contact-us">Discuss your role plan <span aria-hidden="true">↗</span></a>
              </div>
            </aside>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

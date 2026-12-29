import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Footer, Header, PageHero } from '../components';
import { publishedResearchPosts } from '../publication-manifest';

const baseUrl = 'https://virtualassistantprovider.com';
const formatDate = (date: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

export const metadata: Metadata = {
  title: { absolute: 'Philippines virtual assistant research | Virtual Assistant Provider' },
  description: 'A reviewed, source-led report for evaluating Philippines-based virtual assistant hiring with clear evidence limits and candidate checks.',
  alternates: { canonical: `${baseUrl}/research` },
  openGraph: { title: 'Philippines virtual assistant research', description: 'A concise source-led library for safer staffing decisions.', url: `${baseUrl}/research`, type: 'website', images: ['/featured/hire-virtual-assistant-philippines-evidence-guide.png'] },
};

export default function Research() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Philippines virtual assistant research',
    description: metadata.description,
    url: `${baseUrl}/research`,
    mainEntity: { '@type': 'ItemList', numberOfItems: publishedResearchPosts.length, itemListElement: publishedResearchPosts.map((post, index) => ({ '@type': 'ListItem', position: index + 1, url: `${baseUrl}/research/${post.slug}`, name: post.title })) },
  };
  
  const [featured, ...rest] = publishedResearchPosts;

  if (!publishedResearchPosts.length) return <><Header/><main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/assistant-accuracy-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(28, 19, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/assistant-accuracy-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Bricolage Grotesque', 'Bricolage Grotesque Fallback', 'Bricolage Grotesque', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Assistant accuracy: 33.9% of office assistants rate accuracy extremely important</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/when-should-a-virtual-assistant-escalate-a-request-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(28, 19, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/when-should-a-virtual-assistant-escalate-a-request-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Bricolage Grotesque', 'Bricolage Grotesque Fallback', 'Bricolage Grotesque', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">When should a virtual assistant escalate a request?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div style={{maxWidth:1080,margin:"0 auto",padding:"60px 5% 0"}}><h1 style={{fontSize:"clamp(34px,5vw,56px)",lineHeight:1.17}}>Research</h1><p style={{marginTop:18,fontSize:18,lineHeight:1.6}}>We checked 28 job ads in the US. We found “deadline” in 2 and “response” in 1. Here is what those words can tell us about the work.</p></div><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/virtual-assistant-escalation-response-time-matrix\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(28, 19, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/virtual-assistant-escalation-response-time-matrix.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Bricolage Grotesque', 'Bricolage Grotesque Fallback', 'Bricolage Grotesque', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Do virtual assistant jobs mention urgent requests?</strong><span>Read the study &rarr;</span></span></a></div>"}} /></main><Footer/></>;
return (
    <>
      <Header />
      <main className="va-page" id="main-content"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/assistant-accuracy-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(28, 19, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/assistant-accuracy-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Bricolage Grotesque', 'Bricolage Grotesque Fallback', 'Bricolage Grotesque', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Assistant accuracy: 33.9% of office assistants rate accuracy extremely important</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/when-should-a-virtual-assistant-escalate-a-request-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(28, 19, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/when-should-a-virtual-assistant-escalate-a-request-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Bricolage Grotesque', 'Bricolage Grotesque Fallback', 'Bricolage Grotesque', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">When should a virtual assistant escalate a request?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/virtual-assistant-escalation-response-time-matrix\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(28, 19, 34);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/virtual-assistant-escalation-response-time-matrix.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Bricolage Grotesque', 'Bricolage Grotesque Fallback', 'Bricolage Grotesque', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Do virtual assistant jobs mention urgent requests?</strong><span>Read the study &rarr;</span></span></a></div>"}} />
        <PageHero
          eyebrow="Reviewed evidence library"
          title={<>Research for planning Philippines-based teams.</>}
          lead="Source-led reports help buyers frame hiring questions without turning country statistics into promises about an individual."
          crumbs={<><a href="/">Home</a><span>/</span><span>Research</span></>}
          actions={<a className="va-btn va-btn--ghost" href="/blog">Read the practical guides ↗</a>}
          media={
            <div className="va-guide-panel">
              <div className="va-guide-panel-top"><span>Latest report</span><span>{publishedResearchPosts.length} reports</span></div>
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <div className="va-guide-rows">
                {publishedResearchPosts.slice(1, 4).map((post) => (
                  <div className="va-guide-row" key={post.slug}><span>{post.readingMinutes} min</span><strong>{post.title}</strong><span>↗</span></div>
                ))}
              </div>
            </div>
          }
        />

        <section className="va-section">
          <div className="va-container">
            <div className="va-index-toolbar">
              <span>Each report shows how evidence should shape a bounded role</span>
              <span>{publishedResearchPosts.length} reports</span>
            </div>

            {featured ? (
              <a className="va-feature" href={`/research/${featured.slug}`} data-reveal>
                <div className="va-feature-media"><Image src={featured.thumbnail ?? featured.heroImage} alt={featured.heroAlt} width={1200} height={675} sizes="(max-width: 760px) 100vw, 55vw" unoptimized={String(featured.thumbnail ?? featured.heroImage).endsWith('.svg')} /></div>
                <div className="va-feature-copy">
                  <span className="va-post-meta">{featured.topic} · {featured.readingMinutes} min read</span>
                  <h2>{featured.title}</h2>
                  <p>{featured.description}</p>
                  <span className="va-post-meta">Published {formatDate(featured.published)}</span>
                  <span className="va-link" style={{ marginTop: 16 }}>Read the report ↗</span>
                </div>
              </a>
            ) : null}

            <div className="va-posts">
              {rest.map((post, index) => (
                <a className="va-post-card" href={`/research/${post.slug}`} key={post.slug} data-reveal style={{ '--va-delay': `${(index % 3) * 50}ms` } as CSSProperties}>
                  <div className="va-post-media">
                    <Image src={post.thumbnail ?? post.heroImage} alt={post.heroAlt} width={1200} height={675} sizes="(max-width: 760px) 100vw, 33vw" loading="lazy" unoptimized={String(post.thumbnail ?? post.heroImage).endsWith('.svg')} />
                    <span>{post.topic}</span>
                  </div>
                  <div className="va-post-body">
                    <span className="va-post-meta">{post.readingMinutes} min read · {formatDate(post.published)}</span>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <span className="va-link">Read the report ↗</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </main>
      <Footer />
    </>
  );
}

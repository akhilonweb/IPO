import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Cover from '../components/Cover';
import { IPOS, dateLabel, getIpoBySlug } from '../data/ipos';
import { useScrollProgress } from '../lib/useScrollProgress';
import { useActiveSection } from '../lib/useActiveSection';

function slugifyHeading(heading: string): string {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function DetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const ipo = slug ? getIpoBySlug(slug) : undefined;

  const articleRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(articleRef);

  const sectionIds = ipo ? ipo.sections.map((s) => slugifyHeading(s.heading)) : [];
  const activeId = useActiveSection(sectionIds);

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!ipo) {
    return <Navigate to="/" replace />;
  }

  const readNext = IPOS.filter((other) => other.slug !== ipo.slug).slice(0, 2);
  const pullQuoteAfterIndex = Math.min(1, ipo.sections.length - 1);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim().length === 0) return;
    setSubscribed(true);
  }

  return (
    <>
      <Header backLink />
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${progress * 100}%` }} />
      </div>

      <main className="detail-main" ref={articleRef}>
        <div className="detail-meta">
          {ipo.sector.toUpperCase()} · {ipo.readMinutes} MIN READ · {dateLabel(ipo.date)}
        </div>
        <h1 className="detail-headline">{ipo.headline}</h1>
        <p className="detail-standfirst">{ipo.standfirst}</p>

        <Cover from={ipo.coverFrom} to={ipo.coverTo} label={ipo.name} height={220} />

        <div className="detail-body">
          <nav className="toc" aria-label="On this page">
            <div className="toc-title">On this page</div>
            {ipo.sections.map((section) => {
              const id = slugifyHeading(section.heading);
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={id === activeId ? 'active' : ''}
                >
                  {section.heading}
                </a>
              );
            })}
          </nav>

          <article className="article-content">
            {ipo.sections.map((section, index) => {
              const id = slugifyHeading(section.heading);
              return (
                <div key={id}>
                  <section id={id} className="article-section">
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </section>
                  {index === pullQuoteAfterIndex && (
                    <blockquote className="pull-quote">{ipo.pullQuote}</blockquote>
                  )}
                </div>
              );
            })}
          </article>
        </div>

        <div className="subscribe-block">
          <div>
            <div className="subscribe-title">Get an IPO every fortnight</div>
            <div className="subscribe-copy">
              {subscribed ? "You're on the list — first issue lands soon." : 'One new filing, explained, in your inbox.'}
            </div>
          </div>
          {subscribed ? (
            <span className="pill-btn solid subscribed-badge">Subscribed</span>
          ) : (
            <form className="subscribe-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <button type="submit" className="pill-btn solid">
                Subscribe
              </button>
            </form>
          )}
        </div>

        {readNext.length > 0 && (
          <div className="read-next">
            <h3>Read next</h3>
            <div className="read-next-grid">
              {readNext.map((other) => (
                <Link key={other.slug} to={`/ipo/${other.slug}`} className="read-next-card">
                  {other.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}

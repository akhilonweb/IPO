import { useMemo, useState } from 'react';
import Header from '../components/Header';
import IPOCard from '../components/IPOCard';
import { IPOS, SECTORS, type Sector } from '../data/ipos';

type SortOrder = 'newest' | 'oldest' | 'name';

const PAGE_SIZE = 6;

export default function IndexPage() {
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState<Sector | 'All'>('All');
  const [sort, setSort] = useState<SortOrder>('newest');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = IPOS.filter((ipo) => {
      const matchesSector = sector === 'All' || ipo.sector === sector;
      const matchesQuery =
        q.length === 0 ||
        ipo.name.toLowerCase().includes(q) ||
        ipo.hook.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });

    list = [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
      return sort === 'newest' ? diff : -diff;
    });

    return list;
  }, [query, sector, sort]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  function handleSectorChange(next: Sector | 'All') {
    setSector(next);
    setVisibleCount(PAGE_SIZE);
  }

  function handleQueryChange(next: string) {
    setQuery(next);
    setVisibleCount(PAGE_SIZE);
  }

  function handleSortChange(next: SortOrder) {
    setSort(next);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      <Header />
      <main className="index-main">
        <h1 className="index-title">
          All <span>IPOs</span>
        </h1>

        <div className="controls-row">
          <div className="search-input">
            <input
              type="search"
              placeholder="Search IPOs…"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              aria-label="Search IPOs"
            />
          </div>
          <select
            className="pill-select"
            value={sector}
            onChange={(e) => handleSectorChange(e.target.value as Sector | 'All')}
            aria-label="Filter by sector"
          >
            <option value="All">Sector ▾</option>
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            className="pill-select"
            value={sort}
            onChange={(e) => handleSortChange(e.target.value as SortOrder)}
            aria-label="Sort order"
          >
            <option value="newest">Newest ▾</option>
            <option value="oldest">Oldest</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>

        <div className="chip-row" role="group" aria-label="Filter by sector">
          <button
            type="button"
            className={`chip ${sector === 'All' ? 'active' : ''}`}
            onClick={() => handleSectorChange('All')}
          >
            All
          </button>
          {SECTORS.map((s) => (
            <button
              key={s}
              type="button"
              className={`chip ${sector === s ? 'active' : ''}`}
              onClick={() => handleSectorChange(s)}
            >
              {s}
            </button>
          ))}
        </div>

        {visible.length > 0 ? (
          <div className="ipo-grid">
            {visible.map((ipo) => (
              <IPOCard key={ipo.slug} ipo={ipo} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No IPOs match your search yet.</p>
        )}

        {hasMore && (
          <div className="load-more-row">
            <button
              type="button"
              className="pill-btn"
              onClick={() => setVisibleCount((c) => c + 3)}
            >
              Load more
            </button>
          </div>
        )}
      </main>
    </>
  );
}

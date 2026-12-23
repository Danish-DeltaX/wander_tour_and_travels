import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search, Star } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { DestinationCategory } from '../types/platform';
import { formatMoney, formatTemp } from '../services/platformServices';

const DEST_CATS: DestinationCategory[] = [
  'All',
  'Domestic',
  'International',
  'Popular',
  'Trending',
  'Hidden Gems',
  'Seasonal',
  'Budget',
  'Luxury',
];

export const DestinationsPage: React.FC = () => {
  const { state } = useWander();
  const [cat, setCat] = useState<DestinationCategory>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'popular' | 'rating' | 'budget-asc' | 'budget-desc'>('popular');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.destinations
      .filter((d) => {
        const matchCat = cat === 'All' || d.categories.includes(cat);
        const matchQ =
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q);
        return matchCat && matchQ;
      })
      .sort((a, b) => {
        if (sort === 'rating') return b.rating - a.rating;
        if (sort === 'budget-asc') return a.estimatedBudget - b.estimatedBudget;
        if (sort === 'budget-desc') return b.estimatedBudget - a.estimatedBudget;
        return b.reviewsCount - a.reviewsCount;
      });
  }, [state.destinations, cat, query, sort]);

  return (
    <div className="page-wrap">
      <div className="page-hero-banner">
        <img src="/images/santorini-hero.jpg" alt="Sunlit Mediterranean coastline" className="banner-bg" />
        <div style={{ color: '#fff', maxWidth: 560 }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', lineHeight: 1.08 }}>
            Explore Destinations
          </h1>
          <p style={{ fontSize: 14.5, opacity: 0.92, marginTop: 6 }}>
            Curated domestic and international regions with seasonal guidance, budgets, and live tour departures.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: 230 }}>
            <Search size={15} color="#6b7788" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              className="saas-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter destination..."
              style={{ paddingLeft: 36, background: 'rgba(255,252,246,0.95)' }}
            />
          </div>
          <select className="saas-select" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} style={{ width: 175, background: 'rgba(255,252,246,0.95)' }}>
            <option value="popular">Sort: Popular</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="budget-asc">Budget: Low to High</option>
            <option value="budget-desc">Budget: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
        {DEST_CATS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cat === c ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}
            style={{ borderRadius: 999 }}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="saas-card saas-card-pad" style={{ textAlign: 'center', padding: '56px 20px' }}>
          <div style={{ fontWeight: 700, fontSize: 17 }}>No destinations match your filter</div>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 6 }}>Clear your search or switch to All destinations.</p>
          <button type="button" onClick={() => { setCat('All'); setQuery(''); }} className="btn-secondary" style={{ marginTop: 14 }}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="catalog-grid-3">
          {filtered.map((dest) => {
            const pkgCount = state.packages.filter((p) => p.published && p.destinationId === dest.id).length;
            return (
              <Link
                key={dest.id}
                to={`/destinations/${dest.slug}`}
                className="saas-card editorial-card"
                style={{ overflow: 'hidden', textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ position: 'relative', height: 210, overflow: 'hidden' }}>
                  <img src={dest.cardImage} alt={dest.name} className="zoom-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: 'rgba(255,252,246,0.92)',
                      fontSize: 11,
                      fontWeight: 700,
                      color: '#1b3f6b',
                    }}
                  >
                    {dest.scope} · {formatTemp(dest.tempC, state.tempUnit)}
                  </span>
                </div>
                <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 className="font-display" style={{ fontSize: 22, color: '#19293e' }}>{dest.name}</h2>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 700 }}>
                      <Star size={13} fill="#f5b93b" color="#f5b93b" /> {dest.rating.toFixed(1)}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#617082', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={12} /> {dest.country} · {dest.region}
                  </div>
                  <p style={{ fontSize: 13, color: '#536174', marginTop: 8, lineHeight: 1.5, flex: 1 }}>{dest.tagline}</p>
                  <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid rgba(26,42,63,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5 }}>
                    <span>
                      <strong style={{ color: '#1b3f6b', fontSize: 14 }}>Est. {formatMoney(dest.estimatedBudget, state.currency)}</strong> · {pkgCount} tour{pkgCount === 1 ? '' : 's'}
                    </span>
                    <span style={{ color: '#1b3f6b', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      View <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

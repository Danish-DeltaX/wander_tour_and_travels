import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GitCompareArrows, Heart, MapPin, Search, Star } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { PackageCategory } from '../types/platform';
import { formatMoney } from '../services/platformServices';

const PKG_CATS: ('All' | PackageCategory)[] = [
  'All',
  'Domestic Tours',
  'International Tours',
  'Honeymoon Packages',
  'Family Holidays',
  'Group Tours',
  'Solo Travel',
  'Adventure Tours',
  'Luxury Holidays',
  'Weekend Getaways',
  'Cultural Experiences',
  'Wildlife Tours',
  'Road Trips',
];

export const PackagesPage: React.FC = () => {
  const { state, toggleWishlist, toggleCompare } = useWander();
  const [cat, setCat] = useState<'All' | PackageCategory>('All');
  const [destFilter, setDestFilter] = useState('All');
  const [maxBudget, setMaxBudget] = useState(2500);
  const [minRating, setMinRating] = useState(0);
  const [maxDays, setMaxDays] = useState(14);
  const [styleFilter, setStyleFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating' | 'duration'>('popular');

  const published = state.packages.filter((p) => p.published);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published
      .filter((p) => {
        if (cat !== 'All' && p.category !== cat) return false;
        if (destFilter !== 'All' && p.destinationName !== destFilter) return false;
        if (p.price > maxBudget) return false;
        if (p.rating < minRating) return false;
        if (p.days > maxDays) return false;
        if (styleFilter !== 'All' && p.travelStyle !== styleFilter) return false;
        if (q && !`${p.title} ${p.destinationName} ${p.country} ${p.category}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price;
        if (sort === 'price-desc') return b.price - a.price;
        if (sort === 'rating') return b.rating - a.rating;
        if (sort === 'duration') return a.days - b.days;
        return b.reviewsCount - a.reviewsCount;
      });
  }, [published, cat, destFilter, maxBudget, minRating, maxDays, styleFilter, query, sort]);

  return (
    <div className="page-wrap">
      <div className="page-hero-banner">
        <img src="/images/amalfi.jpg" alt="Amalfi Coast villas" className="banner-bg" />
        <div style={{ color: '#fff', maxWidth: 560 }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', lineHeight: 1.08 }}>
            Tours & Packages
          </h1>
          <p style={{ fontSize: 14.5, opacity: 0.92, marginTop: 6 }}>
            Handpicked multi-day departures. Save favorites or select up to 3 to compare side-by-side.
          </p>
        </div>
        {state.compareIds.length > 0 && (
          <Link to="/compare" className="btn-secondary">
            <GitCompareArrows size={15} /> Compare Selected ({state.compareIds.length})
          </Link>
        )}
      </div>

      {/* Category Strip */}
      <div style={{ display: 'flex', gap: 7, overflowX: 'auto', paddingBottom: 8, marginBottom: 14 }}>
        {PKG_CATS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cat === c ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}
            style={{ borderRadius: 999, flexShrink: 0 }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Multi-Facet Filter Bar */}
      <div className="saas-card saas-card-pad" style={{ marginBottom: 22, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))', gap: 12, alignItems: 'end' }}>
        <div>
          <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>Search</label>
          <div style={{ position: 'relative' }}>
            <Search size={14} color="#6b7788" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
            <input className="saas-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Keyword..." style={{ paddingLeft: 32 }} />
          </div>
        </div>
        <div>
          <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>Destination</label>
          <select className="saas-select" value={destFilter} onChange={(e) => setDestFilter(e.target.value)}>
            <option value="All">All Destinations</option>
            {state.destinations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>Travel Style</label>
          <select className="saas-select" value={styleFilter} onChange={(e) => setStyleFilter(e.target.value)}>
            <option value="All">All Styles</option>
            <option>Luxury</option>
            <option>Relaxed</option>
            <option>Adventure</option>
            <option>Cultural</option>
            <option>Family</option>
          </select>
        </div>
        <div>
          <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>
            Max Budget: {formatMoney(maxBudget, state.currency)}
          </label>
          <input type="range" min={900} max={2500} step={50} value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>Min Rating</label>
          <select className="saas-select" value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}>
            <option value={0}>Any</option>
            <option value={4.5}>4.5★+</option>
            <option value={4.8}>4.8★+</option>
            <option value={4.9}>4.9★+</option>
          </select>
        </div>
        <div>
          <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>Max Duration</label>
          <select className="saas-select" value={maxDays} onChange={(e) => setMaxDays(Number(e.target.value))}>
            <option value={14}>Any Length</option>
            <option value={5}>Up to 5 Days</option>
            <option value={7}>Up to 7 Days</option>
            <option value={10}>Up to 10 Days</option>
          </select>
        </div>
        <div>
          <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>Sort By</label>
          <select className="saas-select" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
            <option value="popular">Popularity</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Highest Rated</option>
            <option value="duration">Shortest First</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="saas-card saas-card-pad" style={{ textAlign: 'center', padding: '56px 20px' }}>
          <div style={{ fontWeight: 700, fontSize: 17 }}>No packages match those filters</div>
          <button
            type="button"
            onClick={() => { setCat('All'); setDestFilter('All'); setMaxBudget(2500); setMinRating(0); setMaxDays(14); setStyleFilter('All'); setQuery(''); }}
            className="btn-secondary"
            style={{ marginTop: 12 }}
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="catalog-grid-3">
          {filtered.map((pkg) => {
            const wished = state.wishlistIds.includes(pkg.id);
            const compared = state.compareIds.includes(pkg.id);
            return (
              <article key={pkg.id} className="saas-card editorial-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', height: 196, overflow: 'hidden' }}>
                  <img src={pkg.image} alt={pkg.title} className="zoom-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{ position: 'absolute', top: 12, left: 12, padding: '4px 10px', borderRadius: 999, background: 'rgba(255,252,246,0.94)', color: '#1b3f6b', fontSize: 11, fontWeight: 700 }}>
                    {pkg.badge} · {pkg.durationLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(pkg.id)}
                    aria-label="Toggle wishlist"
                    style={{ position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: 99, background: 'rgba(255,252,246,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: wished ? '#c94c5b' : '#3d4e63' }}
                  >
                    <Heart size={15} fill={wished ? '#c94c5b' : 'none'} />
                  </button>
                </div>

                <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#617082' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={12} color="#1b3f6b" /> {pkg.destinationName}, {pkg.country}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 700, color: '#19293e' }}>
                      <Star size={12} fill="#f5b93b" color="#f5b93b" /> {pkg.rating.toFixed(1)}
                    </span>
                  </div>
                  <h2 className="font-display" style={{ fontSize: 20, marginTop: 6, color: '#19293e', lineHeight: 1.2 }}>
                    {pkg.title}
                  </h2>
                  <div style={{ fontSize: 12, color: '#6b7788', marginTop: 4 }}>{pkg.category} · Next: {pkg.departureDates[0]}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10 }}>
                    {pkg.highlights.slice(0, 2).map((h) => (
                      <span key={h} style={{ padding: '3px 8px', borderRadius: 999, background: '#f2f5f9', color: '#274c78', fontSize: 11, fontWeight: 600 }}>
                        {h}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 11, color: '#8894a3', textDecoration: 'line-through' }}>
                        {formatMoney(pkg.originalPrice, state.currency)}
                      </div>
                      <div style={{ fontSize: 19, fontWeight: 800, color: '#1b3f6b', lineHeight: 1 }}>
                        {formatMoney(pkg.price, state.currency)}
                        <span style={{ fontSize: 11, fontWeight: 500, color: '#6b7788' }}> /guest</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        onClick={() => toggleCompare(pkg.id)}
                        className={compared ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}
                        title="Compare package"
                      >
                        <GitCompareArrows size={13} />
                      </button>
                      <Link to={`/packages/${pkg.slug}`} className="btn-primary btn-sm">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

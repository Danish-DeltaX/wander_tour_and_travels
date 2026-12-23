import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, MapPin, Package, Search, Sparkles, X } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { formatMoney } from '../services/platformServices';

export const GlobalSearchModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { state, recordSearch } = useWander();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const publishedPkgs = state.packages.filter((p) => p.published);
    if (!q) {
      return {
        destinations: state.destinations.slice(0, 4),
        packages: publishedPkgs.slice(0, 4),
        activities: state.activities.slice(0, 3),
      };
    }
    return {
      destinations: state.destinations.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.categories.some((c) => c.toLowerCase().includes(q)),
      ),
      packages: publishedPkgs.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.destinationName.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.travelStyle.toLowerCase().includes(q),
      ),
      activities: state.activities.filter(
        (a) => a.title.toLowerCase().includes(q) || a.location.toLowerCase().includes(q) || a.category.toLowerCase().includes(q),
      ),
    };
  }, [query, state.destinations, state.packages, state.activities]);

  const totalCount = results.destinations.length + results.packages.length + results.activities.length;

  const go = (path: string, term?: string) => {
    if (term) recordSearch(term);
    else if (query.trim()) recordSearch(query.trim());
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(18, 30, 46, 0.45)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '72px 18px 24px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="saas-card"
            style={{ width: '100%', maxWidth: 680, overflow: 'hidden', borderRadius: 24, background: '#fcfaf6' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 18px', borderBottom: '1px solid rgba(26,42,63,0.08)' }}>
              <Search size={18} color="#1b3f6b" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations, packages, countries, activities..."
                style={{ flex: 1, fontSize: 15, color: '#1a2a3f', fontWeight: 500 }}
              />
              <button type="button" onClick={onClose} className="btn-secondary btn-sm" style={{ padding: '4px 8px' }}>
                <X size={15} />
              </button>
            </div>

            <div style={{ padding: '14px 18px 20px', maxHeight: '65vh', overflowY: 'auto' }}>
              {!query && state.recentSearches.length > 0 && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#6b7788', marginBottom: 6 }}>
                    Recent Searches
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {state.recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="btn-secondary btn-sm"
                        style={{ borderRadius: 999 }}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {totalCount === 0 ? (
                <div style={{ textAlign: 'center', padding: '36px 16px' }}>
                  <Compass size={32} color="#1b3f6b" style={{ opacity: 0.45 }} />
                  <div style={{ fontWeight: 700, marginTop: 10 }}>No results for “{query}”</div>
                  <p style={{ fontSize: 13, color: '#617082', marginTop: 4 }}>
                    Try searching Santorini, Honeymoon, Kyoto, Bali, or launch our Demo AI Concierge.
                  </p>
                  <button type="button" onClick={() => go('/ai', query)} className="btn-primary btn-sm" style={{ marginTop: 12 }}>
                    <Sparkles size={13} /> Ask AI Concierge
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {results.destinations.length > 0 && (
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#6b7788', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                        <MapPin size={12} /> Destinations
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 8 }}>
                        {results.destinations.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => go(`/destinations/${d.slug}`, d.name)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 10,
                              padding: 8,
                              borderRadius: 12,
                              background: '#fff',
                              border: '1px solid rgba(26,42,63,0.08)',
                              textAlign: 'left',
                            }}
                          >
                            <img src={d.cardImage} alt={d.name} style={{ width: 40, height: 40, borderRadius: 10, objectFit: 'cover' }} />
                            <div>
                              <div style={{ fontWeight: 700, fontSize: 13.5 }}>{d.name}</div>
                              <div style={{ fontSize: 11.5, color: '#6b7788' }}>{d.country}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.packages.length > 0 && (
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#6b7788', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Package size={12} /> Tour Packages
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {results.packages.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => go(`/packages/${p.slug}`, p.title)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 12,
                              padding: '8px 10px',
                              borderRadius: 12,
                              background: '#fff',
                              border: '1px solid rgba(26,42,63,0.08)',
                              textAlign: 'left',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <img src={p.image} alt={p.title} style={{ width: 44, height: 36, borderRadius: 8, objectFit: 'cover' }} />
                              <div>
                                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{p.title}</div>
                                <div style={{ fontSize: 11.5, color: '#6b7788' }}>{p.destinationName} · {p.durationLabel} · {p.category}</div>
                              </div>
                            </div>
                            <div style={{ fontWeight: 700, color: '#1b3f6b', fontSize: 13 }}>
                              {formatMoney(p.price, state.currency)}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.activities.length > 0 && (
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#6b7788', marginBottom: 6 }}>
                        Experiences
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {results.activities.map((a) => (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() => go('/packages', a.title)}
                            className="btn-secondary btn-sm"
                          >
                            {a.title} · {formatMoney(a.price, state.currency)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

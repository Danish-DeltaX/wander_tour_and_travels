import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, CloudSun, MapPin, Plane, Star, Wallet } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { formatMoney, formatTemp } from '../services/platformServices';

export const DestinationDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { state, recordDestView } = useWander();
  const dest = state.destinations.find((d) => d.slug === slug) ?? state.destinations[0];
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    if (dest) recordDestView(dest.id);
    setHeroIdx(0);
  }, [dest?.id, recordDestView]);

  const relatedPackages = state.packages.filter((p) => p.published && p.destinationId === dest.id);
  const activities = state.activities.filter((a) => a.destinationId === dest.id);
  const reviews = state.reviews.filter((r) => (r.status === 'Approved' || r.status === 'Featured') && r.destinationName === dest.name);
  const others = state.destinations.filter((d) => d.id !== dest.id).slice(0, 3);

  return (
    <div className="page-wrap">
      <Link to="/destinations" className="btn-secondary btn-sm" style={{ marginBottom: 16 }}>
        <ArrowLeft size={14} /> Back to Destinations
      </Link>

      {/* Gallery Header */}
      <div className="saas-card" style={{ overflow: 'hidden', borderRadius: 26, marginBottom: 24 }}>
        <div style={{ position: 'relative', height: 'clamp(280px, 42vw, 420px)' }}>
          <img
            src={dest.gallery[heroIdx] ?? dest.heroImage}
            alt={dest.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,34,58,0.12) 0%, rgba(16,34,58,0.72) 100%)' }} />
          <div style={{ position: 'absolute', left: 28, right: 28, bottom: 24, color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.9, display: 'flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={13} /> {dest.region} · {dest.scope}
              </div>
              <h1 className="font-display" style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', lineHeight: 1.05, marginTop: 4 }}>
                {dest.name}, {dest.country}
              </h1>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {dest.gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setHeroIdx(i)}
                  style={{
                    width: 56,
                    height: 40,
                    borderRadius: 10,
                    overflow: 'hidden',
                    border: i === heroIdx ? '2.5px solid #f5b93b' : '2px solid rgba(255,255,255,0.7)',
                    padding: 0,
                  }}
                >
                  <img src={img} alt="thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Metadata Cards */}
      <div className="kpi-grid" style={{ marginBottom: 24 }}>
        <div className="saas-card saas-card-pad">
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#6b7788', display: 'flex', alignItems: 'center', gap: 5 }}><CloudSun size={14} color="#1b3f6b" /> Weather (Demo)</div>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>{formatTemp(dest.tempC, state.tempUnit)} · {dest.weather}</div>
          <div style={{ fontSize: 11.5, color: '#6b7788', marginTop: 2 }}>API-ready live feed slot</div>
        </div>
        <div className="saas-card saas-card-pad">
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#6b7788', display: 'flex', alignItems: 'center', gap: 5 }}><Calendar size={14} color="#1b3f6b" /> Best Time</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6 }}>{dest.bestTime}</div>
        </div>
        <div className="saas-card saas-card-pad">
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#6b7788', display: 'flex', alignItems: 'center', gap: 5 }}><Plane size={14} color="#1b3f6b" /> Avg Flight</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6 }}>{dest.flightDuration}</div>
        </div>
        <div className="saas-card saas-card-pad">
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#6b7788', display: 'flex', alignItems: 'center', gap: 5 }}><Wallet size={14} color="#1b3f6b" /> Est. Trip Budget</div>
          <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6, color: '#1b3f6b' }}>{formatMoney(dest.estimatedBudget, state.currency)}</div>
        </div>
      </div>

      <div className="detail-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <section className="saas-card saas-card-pad">
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 10 }}>Overview</h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.7, color: '#455569' }}>{dest.overview}</p>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginTop: 18, marginBottom: 8 }}>Popular Attractions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
              {dest.attractions.map((a) => (
                <div key={a} style={{ padding: '10px 13px', borderRadius: 12, background: '#f5f1e8', fontSize: 13.5, fontWeight: 600 }}>
                  {a}
                </div>
              ))}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginTop: 18, marginBottom: 8 }}>Traveler Tips</h3>
            <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13.5, color: '#4e5d70' }}>
              {dest.recommendations.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="saas-card saas-card-pad">
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 12 }}>Available Tour Packages</h2>
            {relatedPackages.length === 0 ? (
              <p style={{ fontSize: 13.5, color: '#617082' }}>No published packages yet — use our Trip Planner to build a custom departure.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {relatedPackages.map((p) => (
                  <div key={p.id} style={{ display: 'flex', gap: 14, padding: 12, borderRadius: 16, border: '1px solid rgba(26,42,63,0.08)', background: '#fff', alignItems: 'center', flexWrap: 'wrap' }}>
                    <img src={p.image} alt={p.title} style={{ width: 92, height: 70, borderRadius: 12, objectFit: 'cover' }} />
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{p.title}</div>
                      <div style={{ fontSize: 12.5, color: '#617082' }}>{p.durationLabel} · {p.category} · ★ {p.rating}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 800, color: '#1b3f6b', fontSize: 16 }}>{formatMoney(p.price, state.currency)}</div>
                      <Link to={`/packages/${p.slug}`} className="btn-primary btn-sm" style={{ marginTop: 6 }}>
                        View Package <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {activities.length > 0 && (
            <section className="saas-card saas-card-pad">
              <h2 className="font-display" style={{ fontSize: 22, marginBottom: 12 }}>Activities & Experiences</h2>
              <div className="catalog-grid-2">
                {activities.map((act) => (
                  <div key={act.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 10, borderRadius: 14, background: '#fff', border: '1px solid rgba(26,42,63,0.08)' }}>
                    <img src={act.image} alt={act.title} style={{ width: 64, height: 56, borderRadius: 10, objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13.5 }}>{act.title}</div>
                      <div style={{ fontSize: 12, color: '#617082' }}>{act.duration} · {formatMoney(act.price, state.currency)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {reviews.length > 0 && (
            <section className="saas-card saas-card-pad">
              <h2 className="font-display" style={{ fontSize: 22, marginBottom: 12 }}>Traveler Reviews</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {reviews.map((r) => (
                  <div key={r.id} style={{ padding: 14, borderRadius: 14, background: '#f7f3ea' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                      <strong>{r.authorName} · {r.origin}</strong>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 700 }}>
                        <Star size={12} fill="#f5b93b" color="#f5b93b" /> {r.rating}
                      </span>
                    </div>
                    <p style={{ fontSize: 13.5, color: '#455569', marginTop: 6 }}>“{r.quote}”</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 76 }}>
          <div className="saas-card saas-card-pad">
            <h3 className="font-display" style={{ fontSize: 21 }}>Plan {dest.name}</h3>
            <p style={{ fontSize: 13, color: '#617082', marginTop: 4 }}>
              Customize dates, hotels, flights, and excursions with our guided planner or multi-city builder.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
              <Link to={`/planner?dest=${encodeURIComponent(dest.name)}`} className="btn-primary">
                Launch 10-Step Trip Planner
              </Link>
              <Link to="/itinerary-builder" className="btn-secondary">
                Open Itinerary Builder
              </Link>
            </div>
          </div>

          <div className="saas-card saas-card-pad">
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>FAQs</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {dest.faqs.map((f) => (
                <div key={f.q}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{f.q}</div>
                  <div style={{ fontSize: 12.5, color: '#5c6b7e', marginTop: 2 }}>{f.a}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="saas-card saas-card-pad">
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Related Destinations</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {others.map((o) => (
                <Link key={o.id} to={`/destinations/${o.slug}`} style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
                  <img src={o.cardImage} alt={o.name} style={{ width: 48, height: 38, borderRadius: 8, objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>{o.name}</div>
                    <div style={{ fontSize: 11.5, color: '#617082' }}>{o.country}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

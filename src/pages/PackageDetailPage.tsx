import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, GitCompareArrows, Heart, MapPin, Minus, Plus, Star, Users, X } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { formatMoney } from '../services/platformServices';

export const PackageDetailPage: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { state, toggleWishlist, toggleCompare, submitReview } = useWander();
  const pkg = state.packages.find((p) => p.slug === slug) ?? state.packages[0];

  const [galleryIdx, setGalleryIdx] = useState(0);
  const [selectedDate, setSelectedDate] = useState(pkg.departureDates[0] ?? '12 Sep 2026');
  const [guests, setGuests] = useState(2);
  const [revName, setRevName] = useState('Clara Horizon');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const wished = state.wishlistIds.includes(pkg.id);
  const compared = state.compareIds.includes(pkg.id);
  const reviews = state.reviews.filter((r) => r.packageId === pkg.id && (r.status === 'Approved' || r.status === 'Featured'));
  const similar = state.packages.filter((p) => p.published && p.id !== pkg.id).slice(0, 3);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revText.trim()) return;
    submitReview({
      packageId: pkg.id,
      packageTitle: pkg.title,
      destinationName: pkg.destinationName,
      authorName: revName || 'Wander Guest',
      origin: 'Verified Traveler',
      rating: revRating,
      title: 'Guest reflection',
      quote: revText.trim(),
    });
    setRevText('');
  };

  return (
    <div className="page-wrap">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <Link to="/packages" className="btn-secondary btn-sm">
          <ArrowLeft size={14} /> All Packages
        </Link>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" onClick={() => toggleCompare(pkg.id)} className="btn-secondary btn-sm">
            <GitCompareArrows size={14} /> {compared ? 'In Compare' : 'Compare'}
          </button>
          <button type="button" onClick={() => toggleWishlist(pkg.id)} className="btn-secondary btn-sm" style={{ color: wished ? '#c94c5b' : undefined }}>
            <Heart size={14} fill={wished ? '#c94c5b' : 'none'} /> {wished ? 'Saved' : 'Wishlist'}
          </button>
        </div>
      </div>

      {/* Gallery */}
      <div className="saas-card" style={{ overflow: 'hidden', borderRadius: 24, marginBottom: 24 }}>
        <div style={{ position: 'relative', height: 'clamp(280px, 38vw, 400px)' }}>
          <img src={pkg.gallery[galleryIdx] ?? pkg.image} alt={pkg.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,34,58,0.12) 0%, rgba(16,34,58,0.72) 100%)' }} />
          <div style={{ position: 'absolute', left: 26, right: 26, bottom: 22, color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <span style={{ display: 'inline-block', padding: '4px 10px', borderRadius: 99, background: '#f5b93b', color: '#1a2a3f', fontSize: 11, fontWeight: 800, marginBottom: 8 }}>
                {pkg.badge} · {pkg.durationLabel} · {pkg.category}
              </span>
              <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.8rem)', lineHeight: 1.08 }}>{pkg.title}</h1>
              <div style={{ display: 'flex', gap: 16, marginTop: 6, fontSize: 13.5, flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><MapPin size={14} /> {pkg.destinationName}, {pkg.country}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Star size={14} fill="#f5b93b" color="#f5b93b" /> {pkg.rating} ({pkg.reviewsCount} reviews)</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Users size={14} /> {pkg.groupSize}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {pkg.gallery.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setGalleryIdx(idx)}
                  style={{ width: 54, height: 38, borderRadius: 8, overflow: 'hidden', border: idx === galleryIdx ? '2px solid #f5b93b' : '2px solid rgba(255,255,255,0.6)', padding: 0 }}
                >
                  <img src={img} alt="gallery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="detail-split">
        {/* Left Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <section className="saas-card saas-card-pad">
            <h2 className="font-display" style={{ fontSize: 23, marginBottom: 8 }}>Overview & Highlights</h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.7, color: '#455569' }}>{pkg.summary}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginTop: 16 }}>
              {pkg.highlights.map((h) => (
                <div key={h} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13.5, padding: '10px 12px', borderRadius: 12, background: '#f5f1e8' }}>
                  <Check size={15} color="#1b3f6b" /> {h}
                </div>
              ))}
            </div>
            <div className="catalog-grid-3" style={{ marginTop: 16, gap: 12 }}>
              <div style={{ padding: 12, borderRadius: 12, background: '#fff', border: '1px solid rgba(26,42,63,0.08)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>ACCOMMODATION</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{pkg.accommodationSummary}</div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: '#fff', border: '1px solid rgba(26,42,63,0.08)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>TRANSPORT</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{pkg.transportSummary}</div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: '#fff', border: '1px solid rgba(26,42,63,0.08)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>MEALS</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{pkg.mealsSummary}</div>
              </div>
            </div>
          </section>

          <section className="saas-card saas-card-pad">
            <h2 className="font-display" style={{ fontSize: 23, marginBottom: 14 }}>Day-by-Day Itinerary</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {pkg.itinerary.map((d) => (
                <div key={d.day} style={{ display: 'flex', gap: 14, padding: 14, borderRadius: 16, background: '#fff', border: '1px solid rgba(26,42,63,0.08)' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: '#e3eef8', color: '#1b3f6b', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    D{d.day}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{d.title}</div>
                    <p style={{ fontSize: 13.5, color: '#536174', marginTop: 3, lineHeight: 1.55 }}>{d.description}</p>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8, fontSize: 11.5, color: '#6b7788', fontWeight: 600 }}>
                      {d.hotel && <span>Stay: {d.hotel}</span>}
                      {d.meals && <span>Meals: {d.meals}</span>}
                      {d.transport && <span>Move: {d.transport}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="saas-card saas-card-pad catalog-grid-2">
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, color: '#1a6d41' }}>What’s Included</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5 }}>
                {pkg.inclusions.map((inc) => (
                  <div key={inc} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Check size={14} color="#1a6d41" /> {inc}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, color: '#a12f2f' }}>Exclusions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5, color: '#5c6b7e' }}>
                {pkg.exclusions.map((exc) => (
                  <div key={exc} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <X size={14} color="#a12f2f" /> {exc}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Reviews + Submit (live moderation workflow #9!) */}
          <section className="saas-card saas-card-pad">
            <h2 className="font-display" style={{ fontSize: 22, marginBottom: 12 }}>Customer Reviews</h2>
            {reviews.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                {reviews.map((r) => (
                  <div key={r.id} style={{ padding: 14, borderRadius: 14, background: '#f6f2e9' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                      <strong>{r.authorName} · {r.origin}</strong>
                      <span style={{ display: 'inline-flex', gap: 3, alignItems: 'center', fontWeight: 700 }}>
                        <Star size={12} fill="#f5b93b" color="#f5b93b" /> {r.rating}
                      </span>
                    </div>
                    <p style={{ fontSize: 13.5, color: '#455569', marginTop: 6 }}>“{r.quote}”</p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: '#6b7788', marginBottom: 16 }}>Be the first to share a story for this package.</p>
            )}

            <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 14, borderTop: '1px solid rgba(26,42,63,0.08)' }}>
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>Leave a Review (sent to Admin Moderation Queue)</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: 10 }}>
                <input className="saas-input" value={revName} onChange={(e) => setRevName(e.target.value)} placeholder="Your name" />
                <select className="saas-select" value={revRating} onChange={(e) => setRevRating(Number(e.target.value))}>
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                </select>
              </div>
              <textarea className="saas-textarea" rows={2} value={revText} onChange={(e) => setRevText(e.target.value)} placeholder="Share your favorite moment..." />
              <button type="submit" className="btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                Submit for Review
              </button>
            </form>
          </section>
        </div>

        {/* Sticky Booking Panel */}
        <aside style={{ position: 'sticky', top: 76, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="saas-card saas-card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#1b3f6b' }}>{formatMoney(pkg.price, state.currency)}</div>
                <div style={{ fontSize: 12, color: '#6b7788' }}>per guest · {pkg.inventory} seats left (demo)</div>
              </div>
              <span style={{ fontSize: 13, color: '#8a95a3', textDecoration: 'line-through' }}>
                {formatMoney(pkg.originalPrice, state.currency)}
              </span>
            </div>

            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>DEPARTURE DATE</label>
                <select className="saas-select" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}>
                  {pkg.departureDates.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>TRAVELLERS</label>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 10px', borderRadius: 12, background: '#f5f1e8' }}>
                  <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="btn-secondary btn-sm" style={{ padding: 6 }}><Minus size={13} /></button>
                  <strong style={{ fontSize: 14 }}>{guests} Guests</strong>
                  <button type="button" onClick={() => setGuests((g) => Math.min(10, g + 1))} className="btn-secondary btn-sm" style={{ padding: 6 }}><Plus size={13} /></button>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid rgba(26,42,63,0.08)', fontSize: 14 }}>
                <span style={{ color: '#5c6b7e' }}>Est. Subtotal</span>
                <strong style={{ color: '#19293e' }}>{formatMoney(pkg.price * guests, state.currency)}</strong>
              </div>

              <button
                type="button"
                onClick={() => navigate(`/book/${pkg.id}?date=${encodeURIComponent(selectedDate)}&guests=${guests}`)}
                className="btn-primary"
                style={{ width: '100%', padding: '12px 18px', fontSize: 14 }}
              >
                Continue to Booking
              </button>
              <Link to={`/planner?dest=${encodeURIComponent(pkg.destinationName)}`} className="btn-secondary" style={{ width: '100%' }}>
                Customize This Trip
              </Link>
              <div style={{ fontSize: 11.5, color: '#6b7788', textAlign: 'center' }}>
                Free cancellation up to 21 days · Simulated checkout
              </div>
            </div>
          </div>

          <div className="saas-card saas-card-pad">
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Similar Packages</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {similar.map((s) => (
                <Link key={s.id} to={`/packages/${s.slug}`} style={{ display: 'flex', gap: 10, textDecoration: 'none', color: 'inherit', alignItems: 'center' }}>
                  <img src={s.image} alt={s.title} style={{ width: 52, height: 42, borderRadius: 8, objectFit: 'cover' }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.title}</div>
                    <div style={{ fontSize: 11.5, color: '#1b3f6b', fontWeight: 600 }}>{formatMoney(s.price, state.currency)} · {s.durationLabel}</div>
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

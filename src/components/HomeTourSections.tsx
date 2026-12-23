import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Copy,
  Headphones,
  Instagram,
  Mail,
  MapPin,
  Minus,
  Plus,
  Quote,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  DAY_EXPERIENCES,
  SEASONAL_DEALS,
  TOUR_CATEGORIES,
  TOUR_PACKAGES,
  TRAVEL_FAQS,
  TRAVEL_GUIDES,
  TRAVELER_REVIEWS,
  TRUST_STATS,
  TourPackage,
  TravelGuide,
} from '../data/toursData';

interface HomeTourSectionsProps {
  onBookTour: (tour: TourPackage) => void;
  onReadGuide: (guide: TravelGuide) => void;
  onNotify: (msg: string) => void;
}

const SECTION_TABS = [
  { id: 'sec-planner', label: 'Plan a Trip' },
  { id: 'sec-packages', label: 'Tour Packages' },
  { id: 'sec-deals', label: 'Seasonal Deals' },
  { id: 'sec-experiences', label: 'Experiences' },
  { id: 'sec-guides', label: 'Travel Guides' },
  { id: 'sec-reviews', label: 'Reviews' },
  { id: 'sec-faq', label: 'FAQ' },
];

export const HomeTourSections: React.FC<HomeTourSectionsProps> = ({
  onBookTour,
  onReadGuide,
  onNotify,
}) => {
  const [activeSectionTab, setActiveSectionTab] = useState('sec-packages');
  const [tourCat, setTourCat] = useState<(typeof TOUR_CATEGORIES)[number]>('All');
  const [plannerDest, setPlannerDest] = useState('All');
  const [plannerMonth, setPlannerMonth] = useState('Sep 2026');
  const [plannerGuests, setPlannerGuests] = useState(2);
  const [openFaq, setOpenFaq] = useState<string>('faq-1');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const jumpTo = (id: string) => {
    setActiveSectionTab(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePlannerSearch = () => {
    setTourCat('All');
    jumpTo('sec-packages');
    onNotify(
      plannerDest === 'All'
        ? `Showing all curated tours for ${plannerGuests} travelers`
        : `Filtered tours for ${plannerDest} · ${plannerMonth}`,
    );
  };

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    onNotify(`Promo code ${code} copied — apply it at booking!`);
  };

  const visiblePackages = TOUR_PACKAGES.filter((p) => {
    const matchesCat = tourCat === 'All' || p.category === tourCat;
    const matchesDest =
      plannerDest === 'All' ||
      p.destination.toLowerCase().includes(plannerDest.toLowerCase()) ||
      p.country.toLowerCase().includes(plannerDest.toLowerCase());
    return matchesCat && matchesDest;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    onNotify('Welcome aboard! Weekly hidden gems are on their way.');
  };

  return (
    <div style={{ marginTop: 28 }}>
      {/* Sticky Claymorphic Home Section Jump Tabs */}
      <nav className="section-tabs-bar" aria-label="Home page sections">
        {SECTION_TABS.map((tab) => {
          const isActive = activeSectionTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => jumpTo(tab.id)}
              style={{
                position: 'relative',
                padding: '10px 18px',
                borderRadius: 999,
                fontSize: 13,
                fontWeight: isActive ? 700 : 600,
                color: isActive ? '#ffffff' : '#334459',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="homeSectionActiveTab"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(155deg, #275182 0%, #15355b 100%)',
                    boxShadow: '0 8px 18px rgba(23, 54, 93, 0.28)',
                  }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* SECTION 1: Quick Tour & Travel Search / Planner Strip */}
      <motion.section
        id="sec-planner"
        className="section-block clay-panel"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ borderRadius: 32, padding: '22px 24px' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <div>
            <h2 className="font-display" style={{ fontSize: 22, color: '#19293e' }}>
              Plan Your Next Tour
            </h2>
            <p style={{ fontSize: 13, color: '#617082' }}>
              Pick a destination, month & party size to tailor guided departures.
            </p>
          </div>
          {plannerDest !== 'All' && (
            <button
              type="button"
              onClick={() => setPlannerDest('All')}
              style={{ fontSize: 12.5, fontWeight: 700, color: '#1e4a7d' }}
            >
              Reset Filter
            </button>
          )}
        </div>

        <div className="booking-strip">
          <div className="booking-field">
            <label htmlFor="planner-dest">Destination</label>
            <select
              id="planner-dest"
              value={plannerDest}
              onChange={(e) => setPlannerDest(e.target.value)}
            >
              <option value="All">Anywhere Sunlit</option>
              <option value="Santorini">Santorini, Greece</option>
              <option value="Amalfi Coast">Amalfi Coast, Italy</option>
              <option value="Interlaken">Interlaken, Switzerland</option>
              <option value="Bali">Bali, Indonesia</option>
              <option value="Kyoto">Kyoto, Japan</option>
              <option value="Cappadocia">Cappadocia, Turkey</option>
            </select>
          </div>

          <div className="booking-field">
            <label htmlFor="planner-month">Departure Window</label>
            <select
              id="planner-month"
              value={plannerMonth}
              onChange={(e) => setPlannerMonth(e.target.value)}
            >
              <option>Sep 2026</option>
              <option>Oct 2026</option>
              <option>Nov 2026</option>
              <option>Apr 2027</option>
              <option>Jun 2027</option>
            </select>
          </div>

          <div className="booking-field">
            <label>Travelers</label>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <button
                type="button"
                onClick={() => setPlannerGuests((g) => Math.max(1, g - 1))}
                aria-label="Decrease guests"
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 99,
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Minus size={13} />
              </button>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: '#19293e' }}>
                {plannerGuests} {plannerGuests === 1 ? 'Guest' : 'Guests'}
              </span>
              <button
                type="button"
                onClick={() => setPlannerGuests((g) => Math.min(12, g + 1))}
                aria-label="Increase guests"
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 99,
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Plus size={13} />
              </button>
            </div>
          </div>

          <div className="booking-field">
            <label htmlFor="planner-style">Tour Style</label>
            <select
              id="planner-style"
              value={tourCat}
              onChange={(e) => setTourCat(e.target.value as (typeof TOUR_CATEGORIES)[number])}
            >
              {TOUR_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={handlePlannerSearch}
            style={{
              height: 54,
              padding: '0 26px',
              borderRadius: 20,
              background: 'linear-gradient(155deg, #275182 0%, #15355b 100%)',
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: '0 8px 18px rgba(23, 54, 93, 0.24)',
              whiteSpace: 'nowrap',
            }}
          >
            <Search size={16} /> Find Tours
          </motion.button>
        </div>
      </motion.section>

      {/* SECTION 2: Signature Tour Packages with Category Tabs */}
      <section id="sec-packages" className="section-block clay-panel-soft" style={{ borderRadius: 34, padding: '24px 24px 28px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.55rem, 2.2vw, 2rem)', color: '#19293e' }}>
              Signature Tour Packages
            </h2>
            <p style={{ fontSize: 13.5, color: '#617082', marginTop: 3 }}>
              Hand-crafted multi-day journeys with boutique stays, local guides & transfers.
            </p>
          </div>

          {/* Interactive Package Category Filter Tabs */}
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
            {TOUR_CATEGORIES.map((cat) => {
              const active = tourCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTourCat(cat)}
                  style={{
                    position: 'relative',
                    padding: '8px 15px',
                    borderRadius: 999,
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: active ? '#fff' : '#2d3f55',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="tourCategoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 999,
                        background: 'linear-gradient(155deg, #275182 0%, #15355b 100%)',
                        boxShadow: '0 8px 16px rgba(23, 54, 93, 0.25)',
                      }}
                    />
                  )}
                  {!active && (
                    <span
                      className="clay-pill"
                      style={{ position: 'absolute', inset: 0, borderRadius: 999 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="packages-grid">
          <AnimatePresence mode="popLayout">
            {visiblePackages.map((pkg) => (
              <motion.article
                key={pkg.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="clay-panel editorial-card"
                style={{
                  borderRadius: 28,
                  padding: 11,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    height: 178,
                    borderRadius: 20,
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="zoom-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: 11,
                      left: 11,
                      padding: '4px 11px',
                      borderRadius: 99,
                      background: 'rgba(255, 252, 246, 0.94)',
                      color: '#1b3f6b',
                      fontSize: 11,
                      fontWeight: 700,
                      boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
                    }}
                  >
                    {pkg.badge}
                  </span>
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      padding: '4px 10px',
                      borderRadius: 99,
                      background: 'rgba(20, 42, 68, 0.84)',
                      color: '#fff',
                      fontSize: 11,
                      fontWeight: 700,
                      backdropFilter: 'blur(6px)',
                    }}
                  >
                    {pkg.duration}
                  </span>
                </div>

                <div style={{ padding: '14px 8px 6px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#617082' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={12} color="#1b3f6b" /> {pkg.destination}, {pkg.country}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 700, color: '#19293e' }}>
                      <Star size={12} fill="#f5b93b" color="#f5b93b" /> {pkg.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3
                    className="font-display"
                    style={{ fontSize: 19, color: '#19293e', marginTop: 6, lineHeight: 1.2 }}
                  >
                    {pkg.title}
                  </h3>

                  <p style={{ fontSize: 12.5, color: '#56667a', marginTop: 7, lineHeight: 1.5, flex: 1 }}>
                    {pkg.summary}
                  </p>

                  {/* Inclusion Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 12 }}>
                    {pkg.includes.slice(0, 3).map((inc) => (
                      <span
                        key={inc}
                        style={{
                          padding: '3px 9px',
                          borderRadius: 99,
                          background: '#ebf2f8',
                          color: '#1f4978',
                          fontSize: 10.5,
                          fontWeight: 700,
                        }}
                      >
                        {inc}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      marginTop: 14,
                      paddingTop: 12,
                      borderTop: '1px dashed rgba(90,104,122,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 11, color: '#8a95a3', textDecoration: 'line-through' }}>
                        ${pkg.originalPrice.toLocaleString()}
                      </div>
                      <div style={{ fontSize: 19, fontWeight: 800, color: '#1b3f6b', lineHeight: 1 }}>
                        ${pkg.price.toLocaleString()}
                        <span style={{ fontSize: 11, fontWeight: 500, color: '#6b7788' }}> /pp</span>
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onBookTour(pkg)}
                      style={{
                        padding: '9px 17px',
                        borderRadius: 999,
                        background: 'linear-gradient(155deg, #275182 0%, #15355b 100%)',
                        color: '#fff',
                        fontSize: 12.5,
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        boxShadow: '0 6px 14px rgba(23, 54, 93, 0.22)',
                      }}
                    >
                      Book Tour <ArrowRight size={13} />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 3: Seasonal Deals & Offers */}
      <section id="sec-deals" className="section-block">
        <div style={{ paddingLeft: 4 }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem, 2.1vw, 1.9rem)', color: '#19293e' }}>
            Seasonal Offers & Escape Deals
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
            Copy a promo code below and unlock instant savings inside the booking drawer.
          </p>
        </div>

        <div className="deals-grid">
          {SEASONAL_DEALS.map((deal) => (
            <motion.div
              key={deal.id}
              whileHover={{ y: -5 }}
              className="clay-card-frame"
              style={{
                position: 'relative',
                borderRadius: 30,
                overflow: 'hidden',
                minHeight: 215,
              }}
            >
              <img
                src={deal.image}
                alt={deal.title}
                className="painting-live"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(96deg, rgba(16,38,66,0.82) 0%, rgba(16,38,66,0.48) 58%, rgba(16,38,66,0.12) 100%)',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  padding: '26px 26px',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      padding: '4px 11px',
                      borderRadius: 99,
                      background: '#f5b93b',
                      color: '#19293e',
                      fontSize: 11,
                      fontWeight: 800,
                    }}
                  >
                    {deal.discount}
                  </span>
                  <span style={{ fontSize: 12, opacity: 0.9, fontWeight: 600 }}>
                    {deal.validUntil}
                  </span>
                </div>
                <div>
                  <h3 className="font-display" style={{ fontSize: 25, lineHeight: 1.12 }}>
                    {deal.title}
                  </h3>
                  <p style={{ fontSize: 13, opacity: 0.9, marginTop: 6, maxWidth: 360 }}>
                    {deal.subtitle}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => copyCode(deal.code)}
                    className="glass-cta-light"
                    style={{
                      padding: '8px 16px',
                      borderRadius: 999,
                      fontSize: 12.5,
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                    }}
                  >
                    <Copy size={13} /> Code: {deal.code}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Day Experiences + Time Slot Chips */}
      <section id="sec-experiences" className="section-block clay-panel-soft" style={{ borderRadius: 34, padding: '24px 24px 28px' }}>
        <div>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem, 2.1vw, 1.9rem)', color: '#19293e' }}>
            Local Experiences & Day Tours
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
            Small-group cultural walks, coastal sails, and culinary workshops hosted by locals.
          </p>
        </div>

        <div className="experiences-grid">
          {DAY_EXPERIENCES.map((exp) => (
            <motion.div
              key={exp.id}
              whileHover={{ y: -6 }}
              className="clay-panel"
              style={{ borderRadius: 24, padding: 10 }}
            >
              <div style={{ position: 'relative', height: 138, borderRadius: 17, overflow: 'hidden' }}>
                <img
                  src={exp.image}
                  alt={exp.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: 9,
                    left: 9,
                    padding: '3px 9px',
                    borderRadius: 99,
                    background: 'rgba(255,252,246,0.92)',
                    color: '#1b3f6b',
                    fontSize: 10.5,
                    fontWeight: 700,
                  }}
                >
                  {exp.category}
                </span>
              </div>
              <div style={{ padding: '11px 5px 5px' }}>
                <h3 style={{ fontSize: 14.5, fontWeight: 700, color: '#19293e', lineHeight: 1.25 }}>
                  {exp.title}
                </h3>
                <div style={{ fontSize: 12, color: '#617082', marginTop: 3 }}>
                  {exp.location}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontSize: 11.5,
                    color: '#536174',
                    marginTop: 7,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Clock size={12} /> {exp.duration}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontWeight: 700 }}>
                    <Star size={12} fill="#f5b93b" color="#f5b93b" /> {exp.rating}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                  {exp.slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => onNotify(`Reserved ${exp.title} (${slot}) — $${exp.price}`)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 99,
                        background: '#e7f0f8',
                        color: '#1b3f6b',
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Why Travel With Wander + Trust Stats */}
      <section className="section-block">
        <div className="pillars-grid">
          {[
            { icon: Compass, title: 'Curated Local Guides', text: 'Storytellers & insiders who unlock hidden sunlit corners.' },
            { icon: ShieldCheck, title: 'Flexible Cancellation', text: 'Free date swaps and full refunds up to 21 days out.' },
            { icon: Headphones, title: '24/7 Trip Concierge', text: 'Real humans on call from takeoff through touchdown.' },
            { icon: Award, title: 'Best Value Guarantee', text: 'Direct boutique partner pricing with zero hidden fees.' },
          ].map((p) => (
            <motion.div
              key={p.title}
              whileHover={{ y: -5 }}
              className="clay-panel"
              style={{ borderRadius: 24, padding: '20px 18px' }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 15,
                  background: 'linear-gradient(155deg, #e7f2fc 0%, #d4e6f7 100%)',
                  color: '#1b3f6b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <p.icon size={21} />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#19293e', marginTop: 12 }}>
                {p.title}
              </h3>
              <p style={{ fontSize: 12.5, color: '#617082', marginTop: 4, lineHeight: 1.5 }}>
                {p.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Live Stats Banner */}
        <div
          className="clay-panel"
          style={{
            marginTop: 16,
            borderRadius: 26,
            padding: '20px 24px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 14,
            textAlign: 'center',
          }}
        >
          {TRUST_STATS.map((s) => (
            <div key={s.label}>
              <div className="font-display" style={{ fontSize: 30, fontWeight: 700, color: '#1b3f6b' }}>
                {s.value}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: '#617082' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: Travel Guides & Stories */}
      <section id="sec-guides" className="section-block">
        <div style={{ paddingLeft: 4 }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem, 2.1vw, 1.9rem)', color: '#19293e' }}>
            Wander Journal & Travel Guides
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
            Editorial notes, secret viewpoints, and slow-travel itineraries from our explorers.
          </p>
        </div>

        <div className="guides-grid">
          {TRAVEL_GUIDES.map((g) => (
            <motion.article
              key={g.id}
              whileHover={{ y: -6 }}
              onClick={() => onReadGuide(g)}
              className="clay-panel"
              style={{ borderRadius: 28, padding: 11, cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: 172, borderRadius: 20, overflow: 'hidden' }}>
                <img
                  src={g.image}
                  alt={g.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '14px 8px 6px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', gap: 10, fontSize: 11.5, fontWeight: 700, color: '#1e4a7d' }}>
                  <span>{g.category}</span>
                  <span>·</span>
                  <span>{g.readTime}</span>
                </div>
                <h3 className="font-display" style={{ fontSize: 18.5, color: '#19293e', marginTop: 6, lineHeight: 1.24 }}>
                  {g.title}
                </h3>
                <p style={{ fontSize: 12.5, color: '#56667a', marginTop: 7, lineHeight: 1.5, flex: 1 }}>
                  {g.excerpt}
                </p>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: '#1b3f6b',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  Read Story <ArrowRight size={13} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* SECTION 7: Verified Traveler Reviews */}
      <section id="sec-reviews" className="section-block clay-panel-soft" style={{ borderRadius: 34, padding: '24px 24px 28px' }}>
        <div>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem, 2.1vw, 1.9rem)', color: '#19293e' }}>
            Voices From the Road
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
            Verified reflections from couples, solo explorers, and families.
          </p>
        </div>

        <div className="reviews-grid">
          {TRAVELER_REVIEWS.map((r) => (
            <motion.div
              key={r.id}
              whileHover={{ y: -5 }}
              className="clay-panel"
              style={{ borderRadius: 26, padding: '22px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: 3 }}>
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} size={14} fill="#f5b93b" color="#f5b93b" />
                  ))}
                </div>
                <Quote size={20} color="#c5d4e4" />
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.6, color: '#3b4b5f', flex: 1 }}>
                “{r.quote}”
              </p>
              <div style={{ borderTop: '1px dashed rgba(90,104,122,0.2)', paddingTop: 10 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#19293e' }}>{r.name}</div>
                <div style={{ fontSize: 11.5, color: '#617082' }}>
                  {r.origin} · {r.trip}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 8: FAQ Accordion */}
      <section id="sec-faq" className="section-block">
        <div style={{ paddingLeft: 4, marginBottom: 14 }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem, 2.1vw, 1.9rem)', color: '#19293e' }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
            Everything you need to know before packing your suitcase.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {TRAVEL_FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id} className="clay-panel" style={{ borderRadius: 22, overflow: 'hidden' }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  style={{
                    width: '100%',
                    padding: '18px 22px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    textAlign: 'left',
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#19293e',
                  }}
                >
                  {faq.question}
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <ChevronDown size={19} color="#1b3f6b" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0 22px 18px', fontSize: 13.5, lineHeight: 1.65, color: '#536174' }}>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Newsletter Banner */}
      <section
        className="section-block clay-panel"
        style={{
          borderRadius: 34,
          padding: '32px 30px',
          background: 'linear-gradient(135deg, #214a79 0%, #163357 100%)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 20,
          border: '3px solid #faf7f1',
        }}
      >
        <div style={{ maxWidth: 440 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 12px',
              borderRadius: 99,
              background: 'rgba(255,255,255,0.16)',
              fontSize: 11.5,
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            <Sparkles size={12} color="#f5b93b" /> Wander Weekly Postcard
          </span>
          <h3 className="font-display" style={{ fontSize: 28, lineHeight: 1.15 }}>
            Get Hidden Gems & Early Flight Drops
          </h3>
          <p style={{ fontSize: 13.5, opacity: 0.88, marginTop: 6 }}>
            One inspiring letter every Sunday — zero spam, pure sunlit wanderlust.
          </p>
        </div>

        {subscribed ? (
          <div
            style={{
              padding: '13px 22px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.2)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            <Check size={18} /> You’re on the postcard list!
          </div>
        ) : (
          <form
            onSubmit={handleSubscribe}
            style={{ display: 'flex', gap: 10, flexWrap: 'wrap', width: 'min(100%, 400px)' }}
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Your email address..."
              style={{
                flex: 1,
                minWidth: 200,
                padding: '13px 18px',
                borderRadius: 999,
                background: 'rgba(255,252,246,0.96)',
                color: '#19293e',
                fontSize: 13.5,
                fontWeight: 500,
              }}
            />
            <button
              type="submit"
              style={{
                padding: '13px 22px',
                borderRadius: 999,
                background: '#f5b93b',
                color: '#19293e',
                fontSize: 13.5,
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              Join <Send size={14} />
            </button>
          </form>
        )}
      </section>

      {/* Refined Wander Tours & Travels Footer */}
      <footer
        className="section-block clay-panel-soft"
        style={{
          borderRadius: 34,
          padding: '32px 30px 24px',
          marginBottom: 8,
        }}
      >
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: '#e3eff9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="22" height="18" viewBox="0 0 32 24" fill="none">
                  <path d="M2 13C6 7 12 7 16 11C20 15 26 15 30 9" stroke="#1E74B8" strokeWidth="3.2" strokeLinecap="round" />
                  <path d="M5 18.5C9.5 14 14 14 18 17C22 20 25.5 19.5 29 15.5" stroke="#4CA6E0" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
              </div>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#1b3f6b' }}>Wander Tours</span>
            </div>
            <p style={{ fontSize: 13, color: '#617082', marginTop: 12, lineHeight: 1.6, maxWidth: 260 }}>
              Crafting serene, painterly journeys across Mediterranean islands, alpine lakes, and timeless heritage routes.
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 800, fontSize: 13.5, color: '#19293e', marginBottom: 10 }}>
              Destinations
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13, color: '#56667a' }}>
              <span>Santorini, Greece</span>
              <span>Amalfi Coast, Italy</span>
              <span>Interlaken, Switzerland</span>
              <span>Kyoto, Japan</span>
              <span>Cappadocia, Turkey</span>
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 800, fontSize: 13.5, color: '#19293e', marginBottom: 10 }}>
              Tours & Services
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13, color: '#56667a' }}>
              <span>Private Honeymoons</span>
              <span>Small Group Escapes</span>
              <span>Day Experiences</span>
              <span>Visa & Insurance Support</span>
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 800, fontSize: 13.5, color: '#19293e', marginBottom: 10 }}>
              Concierge
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#56667a' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Mail size={14} color="#1b3f6b" /> hello@wandertours.co
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Users size={14} color="#1b3f6b" /> 24/7 Live Travel Desk
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Instagram size={14} color="#1b3f6b" /> @wandertours
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 26,
            paddingTop: 16,
            borderTop: '1px solid rgba(90,104,122,0.14)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            fontSize: 12,
            color: '#738091',
          }}
        >
          <span>© 2026 Wander Tours & Travels. Crafted for unforgettable memories.</span>
          <span>Terms · Privacy · Flexible Booking Promise</span>
        </div>
      </footer>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { TourPackage, TravelGuide } from '../data/toursData';

interface TourBookingModalProps {
  tour: TourPackage | null;
  onClose: () => void;
  onViewTrips: () => void;
  onConfirmBooking: (tour: TourPackage, travelers: number, date: string, total: number) => void;
}

const ADDONS = [
  { id: 'transfer', label: 'Private Airport Transfer', price: 85 },
  { id: 'insurance', label: 'Full Travel & Weather Protection', price: 64 },
  { id: 'dinner', label: 'Private Sunset Tasting Dinner', price: 120 },
];

export const TourBookingModal: React.FC<TourBookingModalProps> = ({
  tour,
  onClose,
  onViewTrips,
  onConfirmBooking,
}) => {
  const [travelers, setTravelers] = useState(2);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['transfer']);
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState<string | null>(null);
  const [fullName, setFullName] = useState('Clara Horizon');
  const [email, setEmail] = useState('clara@wandertravel.co');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (tour) {
      setSelectedDate(tour.departure);
      setTravelers(2);
      setConfirmed(false);
      setPromoApplied(null);
      setPromo('');
    }
  }, [tour]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const applyPromo = () => {
    const clean = promo.trim().toUpperCase();
    if (clean === 'WANDER18' || clean === 'HORIZON280') {
      setPromoApplied(clean);
    } else {
      setPromoApplied(null);
    }
  };

  const baseSubtotal = tour ? tour.price * travelers : 0;
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price * travelers : 0);
  }, 0);
  const discount =
    promoApplied === 'WANDER18'
      ? Math.round(baseSubtotal * 0.18)
      : promoApplied === 'HORIZON280'
      ? 280
      : 0;
  const total = Math.max(0, baseSubtotal + addonsTotal - discount);

  return (
    <AnimatePresence>
      {tour && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 130,
            background: 'rgba(18, 30, 46, 0.48)',
            backdropFilter: 'blur(9px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 18,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="clay-panel"
            style={{
              width: '100%',
              maxWidth: 860,
              maxHeight: '90vh',
              overflow: 'auto',
              borderRadius: 34,
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking dialog"
              style={{
                position: 'absolute',
                top: 18,
                right: 18,
                zIndex: 20,
                width: 40,
                height: 40,
                borderRadius: 999,
                background: 'rgba(255,252,246,0.92)',
                border: '1.5px solid #fff',
                boxShadow: '0 6px 14px rgba(0,0,0,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#19293e',
              }}
            >
              <X size={19} />
            </button>

            {confirmed ? (
              <div style={{ padding: '56px 32px', textAlign: 'center' }}>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 999,
                    background: 'linear-gradient(155deg, #e5f6ec 0%, #c8ead6 100%)',
                    color: '#1f7a49',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto',
                    boxShadow: '0 14px 28px rgba(31, 122, 73, 0.18)',
                  }}
                >
                  <CheckCircle2 size={42} />
                </motion.div>
                <h2 className="font-display" style={{ fontSize: 32, color: '#19293e', marginTop: 18 }}>
                  Journey Reserved!
                </h2>
                <p style={{ fontSize: 15, color: '#56667a', marginTop: 8, maxWidth: 440, marginInline: 'auto' }}>
                  Your reservation for <strong>{tour.title}</strong> ({travelers}{' '}
                  {travelers === 1 ? 'traveler' : 'travelers'} · {selectedDate}) has been added to
                  your Trips dashboard.
                </p>
                <div
                  className="clay-inset"
                  style={{
                    display: 'inline-flex',
                    gap: 20,
                    padding: '14px 24px',
                    borderRadius: 20,
                    marginTop: 22,
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#1b3f6b',
                  }}
                >
                  <span>Total: ${total.toLocaleString()}</span>
                  <span>·</span>
                  <span>Free Cancel · 21 Days</span>
                </div>
                <div style={{ marginTop: 26 }}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewTrips();
                    }}
                    style={{
                      padding: '12px 28px',
                      borderRadius: 999,
                      background: 'linear-gradient(155deg, #275182 0%, #16365c 100%)',
                      color: '#fff',
                      fontSize: 14,
                      fontWeight: 600,
                      boxShadow: '0 10px 22px rgba(23, 54, 93, 0.28)',
                    }}
                  >
                    View My Trips
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Header Artwork Strip */}
                <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                  <img
                    src={tour.image}
                    alt={tour.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(16,34,58,0.18) 0%, rgba(16,34,58,0.78) 100%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: 28,
                      right: 28,
                      bottom: 20,
                      color: '#fff',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        borderRadius: 99,
                        background: 'rgba(245, 185, 59, 0.92)',
                        color: '#1b2b3e',
                        fontSize: 11,
                        fontWeight: 800,
                        marginBottom: 8,
                      }}
                    >
                      {tour.badge} · {tour.duration}
                    </span>
                    <h2 className="font-display" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', lineHeight: 1.08 }}>
                      {tour.title}
                    </h2>
                    <div
                      style={{
                        marginTop: 6,
                        display: 'flex',
                        gap: 16,
                        fontSize: 13,
                        opacity: 0.95,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span>{tour.destination}, {tour.country}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Star size={14} fill="#f5b93b" color="#f5b93b" /> {tour.rating} ({tour.reviews} reviews)
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Users size={14} /> {tour.groupSize}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body Grid: Itinerary + Booking Form */}
                <div
                  style={{
                    padding: '24px 28px 28px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                    gap: 24,
                  }}
                >
                  {/* Left: Summary & Itinerary */}
                  <div>
                    <p style={{ fontSize: 13.5, lineHeight: 1.6, color: '#4d5c70' }}>
                      {tour.summary}
                    </p>
                    <h3 style={{ fontSize: 13.5, fontWeight: 700, color: '#19293e', marginTop: 18, marginBottom: 10 }}>
                      Included Highlights
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {tour.includes.map((inc) => (
                        <span
                          key={inc}
                          style={{
                            padding: '5px 11px',
                            borderRadius: 99,
                            background: '#e7f0f8',
                            color: '#1b3f6b',
                            fontSize: 12,
                            fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                          }}
                        >
                          <Check size={12} strokeWidth={2.5} /> {inc}
                        </span>
                      ))}
                    </div>

                    <h3 style={{ fontSize: 13.5, fontWeight: 700, color: '#19293e', marginTop: 20, marginBottom: 10 }}>
                      Day-by-Day Snapshot
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {tour.itinerary.map((step) => (
                        <div
                          key={step.day}
                          style={{
                            display: 'flex',
                            gap: 10,
                            padding: '10px 12px',
                            borderRadius: 16,
                            background: '#faf7f1',
                            border: '1px solid rgba(255,255,255,0.9)',
                          }}
                        >
                          <span
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 10,
                              background: '#e2edf6',
                              color: '#1b3f6b',
                              fontSize: 11,
                              fontWeight: 800,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            D{step.day}
                          </span>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: '#19293e' }}>
                              {step.title}
                            </div>
                            <div style={{ fontSize: 12, color: '#617082', marginTop: 1 }}>
                              {step.detail}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Interactive Booking Calculator */}
                  <div
                    className="clay-panel-soft"
                    style={{
                      borderRadius: 26,
                      padding: 20,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 14,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                      <div>
                        <span style={{ fontSize: 26, fontWeight: 800, color: '#1b3f6b' }}>
                          ${tour.price.toLocaleString()}
                        </span>
                        <span style={{ fontSize: 12.5, color: '#617082' }}> / guest</span>
                      </div>
                      <span
                        style={{
                          fontSize: 13,
                          color: '#8894a3',
                          textDecoration: 'line-through',
                        }}
                      >
                        ${tour.originalPrice.toLocaleString()}
                      </span>
                    </div>

                    {/* Date & Travelers */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <div className="booking-field">
                        <label htmlFor="book-date">Departure</label>
                        <select
                          id="book-date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                        >
                          <option value={tour.departure}>{tour.departure}</option>
                          <option value="18 Oct 2026">18 Oct 2026</option>
                          <option value="06 Nov 2026">06 Nov 2026</option>
                        </select>
                      </div>
                      <div className="booking-field">
                        <label>Travelers</label>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <button
                            type="button"
                            onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                            aria-label="Decrease travelers"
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
                          <span style={{ fontWeight: 800, fontSize: 14 }}>{travelers}</span>
                          <button
                            type="button"
                            onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                            aria-label="Increase travelers"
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
                    </div>

                    {/* Add-ons */}
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#6e7b8d', marginBottom: 6 }}>
                        Upgrade Experiences
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {ADDONS.map((addon) => {
                          const on = selectedAddons.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddon(addon.id)}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '8px 12px',
                                borderRadius: 14,
                                background: on ? '#e4eff8' : '#faf7f1',
                                border: on
                                  ? '1.5px solid rgba(27,63,107,0.34)'
                                  : '1.5px solid rgba(255,255,255,0.9)',
                                fontSize: 12.5,
                                fontWeight: 600,
                                color: '#19293e',
                              }}
                            >
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                                <Sparkles size={13} color={on ? '#1b3f6b' : '#8d99a8'} />
                                {addon.label}
                              </span>
                              <span style={{ color: '#1b3f6b' }}>+${addon.price}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Promo Code */}
                    <div style={{ display: 'flex', gap: 8 }}>
                      <div
                        className="clay-inset"
                        style={{
                          flex: 1,
                          borderRadius: 14,
                          padding: '0 12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <Tag size={13} color="#6e7b8d" />
                        <input
                          type="text"
                          value={promo}
                          onChange={(e) => setPromo(e.target.value)}
                          placeholder="Promo (try WANDER18)"
                          style={{ fontSize: 12.5, width: '100%', padding: '9px 0' }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={applyPromo}
                        className="clay-pill"
                        style={{ padding: '0 14px', borderRadius: 14, fontSize: 12, fontWeight: 700, color: '#1b3f6b' }}
                      >
                        Apply
                      </button>
                    </div>
                    {promoApplied && (
                      <div style={{ fontSize: 11.5, fontWeight: 700, color: '#1f7a49', marginTop: -8 }}>
                        Promo {promoApplied} applied! Saving ${discount.toLocaleString()}
                      </div>
                    )}

                    {/* Contact */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Lead traveler"
                        className="clay-inset"
                        style={{ padding: '9px 12px', borderRadius: 12, fontSize: 12.5 }}
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="clay-inset"
                        style={{ padding: '9px 12px', borderRadius: 12, fontSize: 12.5 }}
                      />
                    </div>

                    {/* Price Summary */}
                    <div
                      style={{
                        borderTop: '1px dashed rgba(90,104,122,0.25)',
                        paddingTop: 12,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 5,
                        fontSize: 12.5,
                        color: '#536174',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Base ({travelers} × ${tour.price.toLocaleString()})</span>
                        <span>${baseSubtotal.toLocaleString()}</span>
                      </div>
                      {addonsTotal > 0 && (
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>Upgrades</span>
                          <span>+${addonsTotal.toLocaleString()}</span>
                        </div>
                      )}
                      {discount > 0 && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#1f7a49', fontWeight: 700 }}>
                          <span>Discount ({promoApplied})</span>
                          <span>−${discount.toLocaleString()}</span>
                        </div>
                      )}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: 16.5,
                          fontWeight: 800,
                          color: '#19293e',
                          marginTop: 4,
                        }}
                      >
                        <span>Total</span>
                        <span>${total.toLocaleString()}</span>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onConfirmBooking(tour, travelers, selectedDate, total);
                        setConfirmed(true);
                      }}
                      style={{
                        width: '100%',
                        padding: '13px 20px',
                        borderRadius: 999,
                        background: 'linear-gradient(155deg, #275182 0%, #15355b 100%)',
                        color: '#fff',
                        fontSize: 14,
                        fontWeight: 700,
                        boxShadow: '0 10px 22px rgba(23, 54, 93, 0.28)',
                      }}
                    >
                      Confirm Reservation
                    </motion.button>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        fontSize: 11.5,
                        color: '#617082',
                      }}
                    >
                      <ShieldCheck size={13} color="#1f7a49" /> Free cancellation up to 21 days before departure
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface GuideReaderModalProps {
  guide: TravelGuide | null;
  onClose: () => void;
}

export const GuideReaderModal: React.FC<GuideReaderModalProps> = ({ guide, onClose }) => {
  return (
    <AnimatePresence>
      {guide && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 130,
            background: 'rgba(18, 30, 46, 0.45)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 18,
          }}
        >
          <motion.article
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="clay-panel"
            style={{
              width: '100%',
              maxWidth: 700,
              maxHeight: '88vh',
              overflow: 'auto',
              borderRadius: 34,
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close guide"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                zIndex: 10,
                width: 38,
                height: 38,
                borderRadius: 99,
                background: 'rgba(255,252,246,0.92)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>
            <img
              src={guide.image}
              alt={guide.title}
              style={{ width: '100%', height: 260, objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '26px 30px 32px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#1e4a7d',
                }}
              >
                <span>{guide.category}</span>
                <span>·</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={12} /> {guide.readTime}
                </span>
              </div>
              <h2 className="font-display" style={{ fontSize: 30, color: '#19293e', marginTop: 8, lineHeight: 1.18 }}>
                {guide.title}
              </h2>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 12.5,
                  color: '#6b7788',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span>By {guide.author}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Calendar size={12} /> {guide.date}
                </span>
              </div>
              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {guide.content.map((para, i) => (
                  <p key={i} style={{ fontSize: 15, lineHeight: 1.75, color: '#3b4a5e' }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

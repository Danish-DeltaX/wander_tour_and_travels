import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ChevronRight,
  Compass,
  Globe,
  Heart,
  MapPin,
  Plus,
  Star,
  Trash2,
  Users,
} from 'lucide-react';
import { Destination, Trip } from '../data/travelData';

const CATEGORIES = ['All', 'Islands', 'Coastal', 'Mountains', 'Culture'] as const;

interface ExploreViewProps {
  destinations: Destination[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenDetail: (dest: Destination) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  destinations,
  savedIds,
  onToggleSave,
  onOpenDetail,
}) => {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');
  const filtered =
    cat === 'All' ? destinations : destinations.filter((d) => d.category === cat);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <div
        className="clay-panel"
        style={{
          borderRadius: 32,
          padding: '24px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >
        <div>
          <h2 className="font-display" style={{ fontSize: 30, color: '#19293e' }}>
            Explore Destinations
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
            Curated sunlit landscapes crafted for slow, unforgettable travel.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CATEGORIES.map((c) => {
            const active = c === cat;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                style={{
                  position: 'relative',
                  padding: '9px 18px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                  color: active ? '#fff' : '#2a3c52',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="exploreCategoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 999,
                      background: 'linear-gradient(155deg, #275182 0%, #16365c 100%)',
                      boxShadow: '0 8px 16px rgba(23, 54, 93, 0.28)',
                    }}
                  />
                )}
                {!active && (
                  <span
                    className="clay-pill"
                    style={{ position: 'absolute', inset: 0, borderRadius: 999 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{c}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20,
        }}
      >
        {filtered.map((dest) => {
          const isSaved = savedIds.includes(dest.id);
          return (
            <motion.article
              key={dest.id}
              layout
              whileHover={{ y: -6 }}
              onClick={() => onOpenDetail(dest)}
              className="clay-panel"
              style={{
                borderRadius: 28,
                padding: 12,
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  height: 196,
                  borderRadius: 20,
                  overflow: 'hidden',
                }}
              >
                <img
                  src={dest.heroImage}
                  alt={dest.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    padding: '4px 11px',
                    borderRadius: 99,
                    background: 'rgba(255,252,246,0.9)',
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#1b3f6b',
                  }}
                >
                  {dest.category}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave(dest.id);
                  }}
                  style={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    width: 34,
                    height: 34,
                    borderRadius: 99,
                    background: 'rgba(255,252,246,0.92)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isSaved ? '#e04f5f' : '#3a4c63',
                  }}
                >
                  <Heart size={15} fill={isSaved ? '#e04f5f' : 'none'} />
                </button>
              </div>
              <div style={{ padding: '14px 8px 6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 className="font-display" style={{ fontSize: 22, color: '#19293e' }}>
                    {dest.name}
                  </h3>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    <Star size={14} fill="#f5b93b" color="#f5b93b" /> {dest.rating}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 12.5,
                    color: '#617082',
                    marginTop: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <MapPin size={12} /> {dest.region}
                </div>
                <p style={{ fontSize: 13, color: '#536174', marginTop: 8, lineHeight: 1.5 }}>
                  {dest.tagline}
                </p>
                <div
                  style={{
                    marginTop: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 800, color: '#1b3f6b' }}>
                    From ${dest.priceFrom}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: '#1b3f6b',
                    }}
                  >
                    Details <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.div>
  );
};

interface TripsViewProps {
  trips: Trip[];
  destinations: Destination[];
  onAddTrip: (dest: Destination) => void;
  onRemoveTrip: (tripId: string) => void;
}

export const TripsView: React.FC<TripsViewProps> = ({
  trips,
  destinations,
  onAddTrip,
  onRemoveTrip,
}) => {
  const [selectedTripId, setSelectedTripId] = useState<string>(trips[0]?.id ?? '');
  const selected = trips.find((t) => t.id === selectedTripId) ?? trips[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <div
        className="clay-panel"
        style={{
          borderRadius: 32,
          padding: '24px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >
        <div>
          <h2 className="font-display" style={{ fontSize: 30, color: '#19293e' }}>
            Your Trips
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
            {trips.length} curated journeys in your travel journal.
          </p>
        </div>
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAddTrip(destinations[Math.floor(Math.random() * destinations.length)])}
          style={{
            padding: '11px 20px',
            borderRadius: 999,
            background: 'linear-gradient(155deg, #275182 0%, #16365c 100%)',
            color: '#fff',
            fontSize: 13.5,
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            boxShadow: '0 10px 20px rgba(23, 54, 93, 0.25)',
          }}
        >
          <Plus size={16} /> New Trip Idea
        </motion.button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 20,
          alignItems: 'start',
        }}
      >
        {/* Trips List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {trips.map((t) => {
            const active = t.id === selected?.id;
            return (
              <motion.div
                key={t.id}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedTripId(t.id)}
                className="clay-panel"
                style={{
                  borderRadius: 24,
                  padding: 14,
                  cursor: 'pointer',
                  border: active
                    ? '2px solid rgba(27,63,107,0.4)'
                    : '2px solid rgba(255,255,255,0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <img
                  src={t.image}
                  alt={t.title}
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 16,
                    objectFit: 'cover',
                    border: '2px solid #fff',
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        padding: '3px 9px',
                        borderRadius: 99,
                        background:
                          t.status === 'Upcoming'
                            ? '#e2edf6'
                            : t.status === 'Completed'
                            ? '#e2f3ea'
                            : '#f9efd5',
                        color:
                          t.status === 'Upcoming'
                            ? '#1b3f6b'
                            : t.status === 'Completed'
                            ? '#247348'
                            : '#9c7012',
                      }}
                    >
                      {t.status}
                    </span>
                  </div>
                  <div style={{ fontSize: 15.5, fontWeight: 700, color: '#19293e', marginTop: 4 }}>
                    {t.title}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      fontSize: 12,
                      color: '#617082',
                      marginTop: 4,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={12} /> {t.dateRange}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Users size={12} /> {t.travelers}
                    </span>
                  </div>
                </div>
                {trips.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveTrip(t.id);
                    }}
                    aria-label={`Remove ${t.title}`}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 99,
                      color: '#8894a3',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Selected Trip Itinerary Timeline */}
        {selected && (
          <div className="clay-panel" style={{ borderRadius: 28, padding: '24px 26px' }}>
            <h3 className="font-display" style={{ fontSize: 24, color: '#19293e' }}>
              {selected.title}
            </h3>
            <p style={{ fontSize: 13, color: '#617082', marginTop: 3 }}>
              Planning readiness: {selected.progress}%
            </p>
            <div
              style={{
                marginTop: 10,
                height: 8,
                borderRadius: 99,
                background: '#e5dfd3',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${selected.progress}%` }}
                transition={{ duration: 0.7 }}
                style={{
                  height: '100%',
                  borderRadius: 99,
                  background: 'linear-gradient(90deg, #2b68a6 0%, #173a63 100%)',
                }}
              />
            </div>

            <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {selected.itinerary.map((step) => (
                <div
                  key={step.day}
                  style={{
                    display: 'flex',
                    gap: 14,
                    alignItems: 'flex-start',
                    padding: '12px 14px',
                    borderRadius: 18,
                    background: '#faf7f1',
                    border: '1px solid rgba(255,255,255,0.9)',
                  }}
                >
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 12,
                      background: '#e2edf6',
                      color: '#1b3f6b',
                      fontSize: 12,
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
                    <div style={{ fontWeight: 700, fontSize: 14, color: '#19293e' }}>
                      {step.title}
                    </div>
                    <div style={{ fontSize: 12.5, color: '#617082', marginTop: 2 }}>{step.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

interface SavedViewProps {
  destinations: Destination[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenDetail: (dest: Destination) => void;
  onExplore: () => void;
}

export const SavedView: React.FC<SavedViewProps> = ({
  destinations,
  savedIds,
  onToggleSave,
  onOpenDetail,
  onExplore,
}) => {
  const saved = destinations.filter((d) => savedIds.includes(d.id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <div className="clay-panel" style={{ borderRadius: 32, padding: '24px 28px' }}>
        <h2 className="font-display" style={{ fontSize: 30, color: '#19293e' }}>
          Saved Escapes
        </h2>
        <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
          Your personal postcard wall of dream destinations.
        </p>
      </div>

      {saved.length === 0 ? (
        <div
          className="clay-panel"
          style={{
            borderRadius: 30,
            padding: '56px 24px',
            textAlign: 'center',
          }}
        >
          <Compass size={42} color="#1b3f6b" style={{ opacity: 0.55 }} />
          <h3 className="font-display" style={{ fontSize: 22, color: '#19293e', marginTop: 12 }}>
            No saved places yet
          </h3>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 6 }}>
            Tap the heart icon on any painting to collect your favorite destinations here.
          </p>
          <button
            type="button"
            onClick={onExplore}
            style={{
              marginTop: 18,
              padding: '11px 22px',
              borderRadius: 999,
              background: '#1b3f6b',
              color: '#fff',
              fontSize: 13.5,
              fontWeight: 600,
            }}
          >
            Explore Destinations
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 20,
          }}
        >
          {saved.map((dest) => (
            <motion.article
              key={dest.id}
              whileHover={{ y: -6 }}
              onClick={() => onOpenDetail(dest)}
              className="clay-panel"
              style={{ borderRadius: 26, padding: 11, cursor: 'pointer' }}
            >
              <div style={{ position: 'relative', height: 170, borderRadius: 18, overflow: 'hidden' }}>
                <img
                  src={dest.cardImage}
                  alt={dest.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave(dest.id);
                  }}
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    width: 32,
                    height: 32,
                    borderRadius: 99,
                    background: 'rgba(255,252,246,0.92)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#e04f5f',
                  }}
                >
                  <Heart size={15} fill="#e04f5f" />
                </button>
              </div>
              <div style={{ padding: '12px 6px 4px' }}>
                <div style={{ fontWeight: 700, fontSize: 16, color: '#19293e' }}>{dest.name}</div>
                <div style={{ fontSize: 12.5, color: '#617082' }}>{dest.country}</div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </motion.div>
  );
};

interface ProfileViewProps {
  tripsCount: number;
  savedCount: number;
  unit: 'C' | 'F';
  onToggleUnit: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  tripsCount,
  savedCount,
  unit,
  onToggleUnit,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <div
        className="clay-panel"
        style={{
          borderRadius: 32,
          padding: '28px 30px',
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          flexWrap: 'wrap',
        }}
      >
        <img
          src="/images/avatar.jpg"
          alt="Explorer"
          style={{
            width: 88,
            height: 88,
            borderRadius: 999,
            objectFit: 'cover',
            border: '4px solid #fff',
            boxShadow: '0 12px 24px rgba(34, 48, 68, 0.16)',
          }}
        />
        <div style={{ flex: 1 }}>
          <h2 className="font-display" style={{ fontSize: 30, color: '#19293e' }}>
            Clara Horizon
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2 }}>
            Coastal Photographer & Slow Traveler · Member since 2023
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleUnit}
          className="clay-pill"
          style={{
            padding: '10px 18px',
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            color: '#1b3f6b',
          }}
        >
          Temperature: °{unit}
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: 16,
        }}
      >
        {[
          { icon: Globe, label: 'Countries Visited', value: '14' },
          { icon: MapPin, label: 'Planned Trips', value: String(tripsCount) },
          { icon: Heart, label: 'Saved Escapes', value: String(savedCount) },
          { icon: Award, label: 'Explorer Level', value: 'Sun Chaser' },
        ].map((stat) => (
          <div key={stat.label} className="clay-panel" style={{ borderRadius: 24, padding: 20 }}>
            <stat.icon size={22} color="#1b3f6b" />
            <div style={{ marginTop: 10, fontSize: 24, fontWeight: 800, color: '#19293e' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 12.5, color: '#617082', marginTop: 2 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

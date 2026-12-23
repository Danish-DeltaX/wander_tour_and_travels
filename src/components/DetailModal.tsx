import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Check,
  Clock,
  Compass,
  Heart,
  MapPin,
  Plane,
  Star,
  Ticket,
  X,
} from 'lucide-react';
import { Destination } from '../data/travelData';
import { QuickActionKind } from './BottomBento';

export type ModalState =
  | { type: 'none' }
  | { type: 'destination'; dest: Destination }
  | { type: 'quick'; kind: QuickActionKind }
  | { type: 'map' };

interface DetailModalProps {
  modal: ModalState;
  activeDest: Destination;
  allDestinations: Destination[];
  unit: 'C' | 'F';
  savedIds: string[];
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onAddTrip: (dest: Destination) => void;
  onSelectDest: (dest: Destination) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  modal,
  activeDest,
  allDestinations,
  unit,
  savedIds,
  onClose,
  onToggleSave,
  onAddTrip,
  onSelectDest,
}) => {
  const formatTemp = (c: number) =>
    unit === 'C' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`;

  return (
    <AnimatePresence>
      {modal.type !== 'none' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(20, 32, 48, 0.44)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="clay-panel"
            style={{
              width: '100%',
              maxWidth: modal.type === 'map' ? 920 : 760,
              maxHeight: '88vh',
              borderRadius: 34,
              overflow: 'auto',
              position: 'relative',
              padding: 0,
            }}
          >
            {/* Close Button */}
            <motion.button
              type="button"
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Close dialog"
              style={{
                position: 'absolute',
                top: 18,
                right: 18,
                zIndex: 20,
                width: 40,
                height: 40,
                borderRadius: 999,
                background: 'rgba(255, 252, 246, 0.92)',
                border: '1.5px solid #fff',
                boxShadow: '0 6px 16px rgba(0,0,0,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#19293e',
              }}
            >
              <X size={19} />
            </motion.button>

            {/* DESTINATION DETAIL VIEW */}
            {modal.type === 'destination' && (
              <div>
                <div style={{ position: 'relative', height: 290, overflow: 'hidden' }}>
                  <img
                    src={modal.dest.heroImage}
                    alt={modal.dest.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(16,38,66,0.12) 0%, rgba(16,38,66,0.72) 100%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: 28,
                      right: 28,
                      bottom: 24,
                      color: '#fff',
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '5px 12px',
                        borderRadius: 99,
                        background: 'rgba(255,255,255,0.22)',
                        backdropFilter: 'blur(6px)',
                        fontSize: 11.5,
                        fontWeight: 600,
                        marginBottom: 8,
                      }}
                    >
                      <MapPin size={12} /> {modal.dest.region}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        gap: 12,
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <h2 className="font-display" style={{ fontSize: 38, lineHeight: 1 }}>
                          {modal.dest.name}
                        </h2>
                        <div style={{ fontSize: 16, opacity: 0.92, marginTop: 4 }}>
                          {modal.dest.country}
                        </div>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 14,
                          fontSize: 14,
                          fontWeight: 600,
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <Star size={16} fill="#f5b93b" color="#f5b93b" />
                          {modal.dest.rating} ({modal.dest.reviews.toLocaleString()})
                        </span>
                        <span>{formatTemp(modal.dest.tempC)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '24px 28px 28px' }}>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#46566a' }}>
                    {modal.dest.description}
                  </p>

                  {/* Stats Row */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: 12,
                      marginTop: 20,
                    }}
                  >
                    {[
                      { icon: Calendar, label: 'Best Time', value: modal.dest.bestTime },
                      { icon: Plane, label: 'Flight Time', value: modal.dest.flightDuration },
                      { icon: Ticket, label: 'From', value: `$${modal.dest.priceFrom}` },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="clay-inset"
                        style={{ padding: '12px 14px', borderRadius: 18 }}
                      >
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            color: '#6b7788',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 5,
                          }}
                        >
                          <s.icon size={13} color="#1b3f6b" /> {s.label}
                        </div>
                        <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: '#19293e' }}>
                          {s.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <h3
                    style={{
                      marginTop: 22,
                      marginBottom: 10,
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#19293e',
                    }}
                  >
                    Signature Experiences
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                    {modal.dest.highlights.map((h) => (
                      <div
                        key={h}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 9,
                          fontSize: 13.5,
                          color: '#3a4b60',
                          background: '#faf7f1',
                          padding: '10px 12px',
                          borderRadius: 14,
                          border: '1px solid rgba(255,255,255,0.9)',
                        }}
                      >
                        <span
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 99,
                            background: '#e2edf6',
                            color: '#1b3f6b',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Check size={13} strokeWidth={2.5} />
                        </span>
                        {h}
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        onAddTrip(modal.dest);
                        onClose();
                      }}
                      style={{
                        flex: 1,
                        minWidth: 180,
                        padding: '13px 22px',
                        borderRadius: 999,
                        background: 'linear-gradient(155deg, #275182 0%, #16365c 100%)',
                        color: '#fff',
                        fontSize: 14,
                        fontWeight: 600,
                        boxShadow: '0 10px 22px rgba(23, 54, 93, 0.28)',
                      }}
                    >
                      Plan a Trip to {modal.dest.name}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onToggleSave(modal.dest.id)}
                      className="clay-pill"
                      style={{
                        padding: '13px 20px',
                        borderRadius: 999,
                        fontSize: 14,
                        fontWeight: 600,
                        color: savedIds.includes(modal.dest.id) ? '#e04f5f' : '#1b3f6b',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <Heart
                        size={16}
                        fill={savedIds.includes(modal.dest.id) ? '#e04f5f' : 'none'}
                      />
                      {savedIds.includes(modal.dest.id) ? 'Saved' : 'Save'}
                    </motion.button>
                  </div>
                </div>
              </div>
            )}

            {/* QUICK ACTION DRAWER (Hotels / Flights / Activities / Packages) */}
            {modal.type === 'quick' && (
              <div style={{ padding: '28px 30px 30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 16,
                      background: 'linear-gradient(155deg, #e7f2fc 0%, #d3e6f7 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#1b3f6b',
                    }}
                  >
                    {modal.kind === 'hotels' && <MapPin size={22} />}
                    {modal.kind === 'flights' && <Plane size={22} />}
                    {modal.kind === 'activities' && <Compass size={22} />}
                    {modal.kind === 'packages' && <Ticket size={22} />}
                  </div>
                  <div>
                    <h2
                      className="font-display"
                      style={{ fontSize: 28, color: '#19293e', textTransform: 'capitalize' }}
                    >
                      {modal.kind} in {activeDest.name}
                    </h2>
                    <p style={{ fontSize: 13.5, color: '#617082' }}>
                      Curated handpicked options for your upcoming journey.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {modal.kind === 'hotels' &&
                    activeDest.hotels.map((h) => (
                      <div
                        key={h.name}
                        className="clay-panel-soft"
                        style={{
                          padding: '16px 20px',
                          borderRadius: 20,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 15.5, color: '#19293e' }}>
                            {h.name}
                          </div>
                          <div style={{ fontSize: 12.5, color: '#617082', marginTop: 2 }}>
                            {h.style} · ★ {h.rating}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontWeight: 800, fontSize: 17, color: '#1b3f6b' }}>
                            ${h.price}
                          </div>
                          <div style={{ fontSize: 11, color: '#7a8797' }}>per night</div>
                        </div>
                      </div>
                    ))}

                  {modal.kind === 'flights' &&
                    activeDest.flights.map((f) => (
                      <div
                        key={f.route}
                        className="clay-panel-soft"
                        style={{
                          padding: '16px 20px',
                          borderRadius: 20,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 15.5, color: '#19293e' }}>
                            {f.route}
                          </div>
                          <div
                            style={{
                              fontSize: 12.5,
                              color: '#617082',
                              marginTop: 2,
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                            }}
                          >
                            <span>{f.airline}</span>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                              <Clock size={12} /> {f.duration}
                            </span>
                          </div>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 17, color: '#1b3f6b' }}>
                          ${f.price}
                        </div>
                      </div>
                    ))}

                  {modal.kind === 'activities' &&
                    activeDest.activities.map((a) => (
                      <div
                        key={a.title}
                        className="clay-panel-soft"
                        style={{
                          padding: '16px 20px',
                          borderRadius: 20,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 15.5, color: '#19293e' }}>
                            {a.title}
                          </div>
                          <div style={{ fontSize: 12.5, color: '#617082', marginTop: 2 }}>
                            Guided experience · {a.duration}
                          </div>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 17, color: '#1b3f6b' }}>
                          ${a.price}
                        </div>
                      </div>
                    ))}

                  {modal.kind === 'packages' &&
                    activeDest.packages.map((p) => (
                      <div
                        key={p.title}
                        className="clay-panel-soft"
                        style={{
                          padding: '18px 20px',
                          borderRadius: 20,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 16, color: '#19293e' }}>
                            {p.title}
                          </div>
                          <div style={{ fontSize: 12.5, color: '#617082', marginTop: 2 }}>
                            {p.days} days · {p.includes}
                          </div>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 18, color: '#1b3f6b' }}>
                          ${p.price.toLocaleString()}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* FULL INTERACTIVE WORLD MAP VIEW */}
            {modal.type === 'map' && (
              <div style={{ padding: '24px 26px 26px' }}>
                <h2 className="font-display" style={{ fontSize: 28, color: '#19293e' }}>
                  Explore the World
                </h2>
                <p style={{ fontSize: 13.5, color: '#617082', marginTop: 2, marginBottom: 16 }}>
                  Click any golden pin to preview destination artwork, weather & flight duration.
                </p>
                <div
                  style={{
                    position: 'relative',
                    height: 410,
                    borderRadius: 26,
                    overflow: 'hidden',
                    border: '5px solid #faf7f1',
                    boxShadow: '0 14px 30px rgba(34, 52, 74, 0.14)',
                  }}
                >
                  <img
                    src="/images/world-map.jpg"
                    alt="Interactive watercolor world map"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <svg
                    viewBox="0 0 800 410"
                    preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                  >
                    <path
                      id="modal-flight-arc"
                      d="M 406 148 Q 430 170 452 193 Q 560 155 652 291"
                      fill="none"
                      stroke="#f7c844"
                      strokeWidth="3"
                      strokeDasharray="8 8"
                      strokeLinecap="round"
                    />
                    <g>
                      <animateMotion dur="10s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#modal-flight-arc" />
                      </animateMotion>
                      <path
                        d="M -9 -6 L 11 0 L -9 6 L -5 0 Z"
                        fill="#153861"
                        stroke="#fff"
                        strokeWidth="1.5"
                      />
                    </g>
                  </svg>

                  {allDestinations.map((dest) => {
                    const isCurrent = dest.id === activeDest.id;
                    return (
                      <motion.button
                        key={dest.id}
                        type="button"
                        whileHover={{ scale: 1.12, y: -3 }}
                        onClick={() => {
                          onSelectDest(dest);
                          onClose();
                        }}
                        style={{
                          position: 'absolute',
                          left: `${dest.mapCoords.x}%`,
                          top: `${dest.mapCoords.y}%`,
                          transform: 'translate(-50%, -50%)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '5px 12px 5px 5px',
                          borderRadius: 999,
                          background: isCurrent
                            ? 'rgba(23, 54, 93, 0.94)'
                            : 'rgba(255, 252, 246, 0.95)',
                          color: isCurrent ? '#fff' : '#19293e',
                          border: '2px solid #fff',
                          boxShadow: '0 10px 22px rgba(20, 38, 62, 0.25)',
                          zIndex: 8,
                        }}
                      >
                        <img
                          src={dest.cardImage}
                          alt={dest.name}
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 999,
                            objectFit: 'cover',
                          }}
                        />
                        <div style={{ textAlign: 'left', lineHeight: 1.1 }}>
                          <div style={{ fontSize: 12, fontWeight: 700 }}>{dest.name}</div>
                          <div style={{ fontSize: 10, opacity: 0.78 }}>
                            {formatTemp(dest.tempC)}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

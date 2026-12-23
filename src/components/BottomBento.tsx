import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  MapPin,
  Pause,
  Plane,
  Play,
  SkipBack,
  SkipForward,
  Ticket,
} from 'lucide-react';
import {
  AMBIENT_TRACKS,
  Destination,
  INSPIRATION_QUOTES,
} from '../data/travelData';
import { soundEngine } from '../utils/oceanAudio';

export type QuickActionKind = 'hotels' | 'flights' | 'activities' | 'packages';

interface BottomBentoProps {
  destinations: Destination[];
  activeDest: Destination;
  onQuickAction: (kind: QuickActionKind) => void;
  onOpenMap: () => void;
  onSelectDest: (dest: Destination) => void;
}

const QUICK_ACTIONS: {
  id: QuickActionKind;
  label: string;
  bg: string;
  iconColor: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; fill?: string; color?: string }>;
  fillTint: string;
}[] = [
  {
    id: 'hotels',
    label: 'Hotels',
    bg: 'radial-gradient(circle at 30% 25%, #f5fbff 0%, #dbeefa 100%)',
    iconColor: '#2576b8',
    fillTint: '#48a0df',
    icon: MapPin,
  },
  {
    id: 'flights',
    label: 'Flights',
    bg: 'radial-gradient(circle at 30% 25%, #f4faff 0%, #d8ecfa 100%)',
    iconColor: '#2c84c7',
    fillTint: '#49a6e8',
    icon: Plane,
  },
  {
    id: 'activities',
    label: 'Activities',
    bg: 'radial-gradient(circle at 30% 25%, #fffcf1 0%, #f9ecc4 100%)',
    iconColor: '#c98d12',
    fillTint: '#f5be42',
    icon: Compass,
  },
  {
    id: 'packages',
    label: 'Packages',
    bg: 'radial-gradient(circle at 30% 25%, #f2f8ff 0%, #d5e6f8 100%)',
    iconColor: '#2369ad',
    fillTint: '#3e8fd6',
    icon: Ticket,
  },
];

export const BottomBento: React.FC<BottomBentoProps> = ({
  destinations,
  activeDest,
  onQuickAction,
  onOpenMap,
  onSelectDest,
}) => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(42);
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);

  const track = AMBIENT_TRACKS[trackIdx];
  const quote = INSPIRATION_QUOTES[quoteIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    return () => soundEngine.stop();
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      soundEngine.stop();
      setIsPlaying(false);
    } else {
      soundEngine.start(track.preset);
      setIsPlaying(true);
    }
  };

  const changeTrack = (dir: -1 | 1) => {
    const next = (trackIdx + dir + AMBIENT_TRACKS.length) % AMBIENT_TRACKS.length;
    setTrackIdx(next);
    setProgress(12);
    if (isPlaying) {
      soundEngine.start(AMBIENT_TRACKS[next].preset);
    }
  };

  // Curved flight route paths matching world-map coordinates (Interlaken -> Santorini -> Bali)
  const routeMain = 'M 305 80 Q 326 95 339 103 Q 418 76 489 156';

  return (
    <section className="bottom-bento">
      {/* LEFT COLUMN: Travel Inspiration + Ocean Breeze Audio Player */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Travel Inspiration Card */}
        <motion.div
          className="clay-card-frame"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          onClick={() => setQuoteIdx((i) => (i + 1) % INSPIRATION_QUOTES.length)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) =>
            e.key === 'Enter' && setQuoteIdx((i) => (i + 1) % INSPIRATION_QUOTES.length)
          }
          title="Click for next quote"
          style={{
            position: 'relative',
            borderRadius: 30,
            height: 224,
            overflow: 'hidden',
            cursor: 'pointer',
          }}
        >
          <img
            src="/images/inspiration.jpg"
            alt="Mediterranean whitewashed terrace overlooking sea"
            className="painting-live"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          {/* Soft cream-sky veil for legible dark editorial quote */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(92deg, rgba(246, 244, 238, 0.72) 0%, rgba(240, 244, 249, 0.42) 45%, rgba(255,255,255,0) 76%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              maxWidth: '64%',
            }}
          >
            <div
              className="font-display"
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: '#1f456e',
                letterSpacing: '-0.01em',
              }}
            >
              Travel Inspiration
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={quoteIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <blockquote
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.25rem, 1.8vw, 1.6rem)',
                    fontWeight: 500,
                    lineHeight: 1.24,
                    color: '#1b2b3e',
                    whiteSpace: 'pre-line',
                  }}
                >
                  “{quote.text}”
                </blockquote>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: '#3f5065',
                    opacity: 0.85,
                  }}
                >
                  — {quote.author}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Tiny quote pager dots */}
            <div style={{ display: 'flex', gap: 6 }}>
              {INSPIRATION_QUOTES.map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: i === quoteIdx ? 18 : 6,
                    height: 5,
                    borderRadius: 99,
                    background: i === quoteIdx ? '#1b3f6b' : 'rgba(27, 63, 107, 0.25)',
                    transition: 'width 0.3s ease, background 0.3s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Audio Player Pill ("Ocean Breeze") */}
        <motion.div
          className="clay-panel"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            borderRadius: 28,
            padding: '12px 20px 12px 13px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          {/* Album Thumbnail with soft playing glow */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <motion.img
              key={track.id}
              src={track.cover}
              alt={track.title}
              animate={isPlaying ? { scale: [1, 1.05, 1] } : { scale: 1 }}
              transition={isPlaying ? { repeat: Infinity, duration: 3.2, ease: 'easeInOut' } : undefined}
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                objectFit: 'cover',
                border: '2px solid #fff',
                boxShadow: isPlaying
                  ? '0 8px 20px rgba(34, 91, 148, 0.28)'
                  : '0 6px 14px rgba(50, 44, 34, 0.14)',
                display: 'block',
              }}
            />
          </div>

          {/* Track info + slider */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: '#19293e',
                  letterSpacing: '-0.015em',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {track.title}
              </div>
              {/* Live Equalizer Bars */}
              {isPlaying && (
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2.5, height: 12 }}>
                  {[0, 0.18, 0.34, 0.12].map((delay, i) => (
                    <motion.span
                      key={i}
                      animate={{ height: [3, 12, 5, 10, 3] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.1,
                        delay,
                        ease: 'easeInOut',
                      }}
                      style={{
                        width: 2.5,
                        borderRadius: 99,
                        background: '#25609d',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            <div style={{ fontSize: 12, color: '#6b7788', marginTop: 1 }}>{track.artist}</div>

            {/* Scrubbable slider */}
            <div style={{ position: 'relative', marginTop: 8, display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: 4,
                  borderRadius: 99,
                  background: '#dcd6c9',
                  overflow: 'hidden',
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: '100%',
                    borderRadius: 99,
                    background: 'linear-gradient(90deg, #2b68a6 0%, #173a63 100%)',
                  }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="wander-slider"
                aria-label="Audio progress"
                style={{ position: 'relative', zIndex: 2 }}
              />
            </div>
          </div>

          {/* Playback Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <motion.button
              type="button"
              onClick={() => changeTrack(-1)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous track"
              style={{
                width: 30,
                height: 30,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1b2b3e',
              }}
            >
              <SkipBack size={18} fill="#1b2b3e" />
            </motion.button>

            <motion.button
              type="button"
              onClick={togglePlay}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              aria-label={isPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
              style={{
                width: 50,
                height: 50,
                borderRadius: 999,
                background: 'linear-gradient(155deg, #254f80 0%, #133256 100%)',
                boxShadow: '0 10px 22px rgba(23, 54, 93, 0.34), inset 0 1px 1px rgba(255,255,255,0.34)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
              }}
            >
              {isPlaying ? (
                <Pause size={21} fill="#fff" />
              ) : (
                <Play size={21} fill="#fff" style={{ marginLeft: 2 }} />
              )}
            </motion.button>

            <motion.button
              type="button"
              onClick={() => changeTrack(1)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next track"
              style={{
                width: 30,
                height: 30,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1b2b3e',
              }}
            >
              <SkipForward size={18} fill="#1b2b3e" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* RIGHT COLUMN: 4 Quick Action Icons + Explore the Map */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* 4 Tactile Quick Action Pebbles */}
        <motion.div
          className="quick-actions-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.56, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {QUICK_ACTIONS.map((action, idx) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.id}
                type="button"
                onClick={() => onQuickAction(action.id)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + idx * 0.05, duration: 0.5 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 999,
                    background: action.bg,
                    border: '3px solid #faf7f1',
                    boxShadow:
                      '0 12px 24px rgba(56, 52, 42, 0.1), inset 0 2px 4px rgba(255,255,255,0.95)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon
                    size={28}
                    strokeWidth={1.9}
                    color={action.iconColor}
                    fill={action.fillTint}
                  />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#24354b' }}>
                  {action.label}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Explore the Map Interactive Card */}
        <motion.div
          className="clay-card-frame"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.64, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          style={{
            position: 'relative',
            borderRadius: 30,
            height: 212,
            overflow: 'hidden',
          }}
        >
          <img
            src="/images/world-map.jpg"
            alt="Watercolor world map"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />

          {/* Subtle Left Light Scrim for crisp heading readability */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(168, 200, 224, 0.72) 0%, rgba(182, 210, 232, 0.25) 45%, rgba(255,255,255,0) 72%)',
              pointerEvents: 'none',
            }}
          />

          {/* Animated SVG Flight Routes, Flying Plane & Interactive Pins */}
          <svg
            viewBox="0 0 600 220"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            {/* Dashed curved route */}
            <path
              id="wander-flight-path"
              d={routeMain}
              fill="none"
              stroke="rgba(248, 202, 82, 0.95)"
              strokeWidth="2.4"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            {/* Secondary delicate arc */}
            <path
              d="M 250 105 Q 350 148 485 112"
              fill="none"
              stroke="rgba(255, 255, 255, 0.55)"
              strokeWidth="1.6"
              strokeDasharray="4 6"
            />

            {/* Single refined miniature plane gliding along the route */}
            <g>
              <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
                <mpath href="#wander-flight-path" />
              </animateMotion>
              <path
                d="M -7 -5 L 8 0 L -7 5 L -4 0 Z"
                fill="#153861"
                stroke="#ffffff"
                strokeWidth="1.2"
              />
            </g>
          </svg>

          {/* Interactive Pulsing Map Pins */}
          {destinations.map((dest) => {
            const isSelected = dest.id === activeDest.id;
            return (
              <div
                key={dest.id}
                style={{
                  position: 'absolute',
                  left: `${dest.mapCoords.x}%`,
                  top: `${dest.mapCoords.y}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 6,
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectDest(dest)}
                  onMouseEnter={() => setHoveredPin(dest.id)}
                  onMouseLeave={() => setHoveredPin(null)}
                  aria-label={`Select ${dest.name} on map`}
                  style={{
                    position: 'relative',
                    width: isSelected ? 22 : 16,
                    height: isSelected ? 22 : 16,
                    borderRadius: 999,
                    background: isSelected ? '#f5b93b' : '#ffd15c',
                    border: '2.5px solid #ffffff',
                    boxShadow: '0 4px 12px rgba(23, 45, 74, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'width 0.25s ease, height 0.25s ease',
                  }}
                >
                  <span
                    className="pin-ripple"
                    style={{
                      position: 'absolute',
                      inset: -4,
                      borderRadius: 999,
                      border: '2px solid rgba(255, 224, 128, 0.9)',
                    }}
                  />
                </button>

                <AnimatePresence>
                  {hoveredPin === dest.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.9 }}
                      style={{
                        position: 'absolute',
                        bottom: 'calc(100% + 8px)',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        whiteSpace: 'nowrap',
                        background: 'rgba(20, 44, 74, 0.92)',
                        color: '#fff',
                        padding: '4px 9px',
                        borderRadius: 10,
                        fontSize: 11,
                        fontWeight: 600,
                        boxShadow: '0 6px 14px rgba(0,0,0,0.2)',
                        pointerEvents: 'none',
                      }}
                    >
                      {dest.name} · {dest.flightDuration}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Overlay Heading & CTA */}
          <div
            style={{
              position: 'relative',
              zIndex: 5,
              padding: '26px 26px',
              maxWidth: 250,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <h3
              style={{
                fontSize: 21,
                fontWeight: 700,
                color: '#162b44',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
              }}
            >
              Explore the Map
            </h3>
            <p
              style={{
                marginTop: 6,
                fontSize: 13,
                color: '#2d4663',
                fontWeight: 500,
                lineHeight: 1.4,
              }}
            >
              Find amazing places around the world.
            </p>
            <motion.button
              type="button"
              onClick={onOpenMap}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="glass-cta-light"
              style={{
                marginTop: 16,
                alignSelf: 'flex-start',
                pointerEvents: 'auto',
                padding: '9px 18px',
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              View Map <ArrowRight size={14} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

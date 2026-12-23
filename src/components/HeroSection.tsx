import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, ChevronRight, MapPin, Plus, Users, Heart } from 'lucide-react';
import { Destination, Trip } from '../data/travelData';

interface HeroSectionProps {
  activeDest: Destination;
  allDestinations: Destination[];
  upcomingTrip: Trip;
  unit: 'C' | 'F';
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onToggleUnit: () => void;
  onSelectDest: (dest: Destination) => void;
  onExploreDest: (dest: Destination) => void;
  onViewAllTrips: () => void;
  onOpenTrip: (trip: Trip) => void;
}

// Organic wavy silhouette carefully matching the sculpted Santorini hero card
const HERO_BLOB_PATH =
  'M 0.08,0.14 C 0.16,0.06 0.25,0.08 0.34,0.06 C 0.45,0.02 0.54,0.005 0.65,0.03 C 0.77,0.06 0.80,0.20 0.87,0.27 C 0.94,0.34 0.985,0.40 0.985,0.56 C 0.985,0.72 0.96,0.88 0.85,0.94 C 0.74,0.99 0.64,0.985 0.53,0.955 C 0.41,0.925 0.29,0.95 0.16,0.945 C 0.055,0.94 0.015,0.85 0.015,0.70 C 0.015,0.56 0.045,0.48 0.03,0.34 C 0.015,0.23 0.025,0.19 0.08,0.14 Z';

// Organic kidney/palette shape nestled along the upper-right valley of the hero
const WEATHER_BLOB_PATH =
  'M 0.58,0.04 C 0.78,0.01 0.97,0.16 0.975,0.46 C 0.98,0.76 0.80,0.97 0.51,0.97 C 0.22,0.97 0.04,0.80 0.04,0.58 C 0.04,0.40 0.19,0.33 0.29,0.26 C 0.40,0.18 0.40,0.06 0.58,0.04 Z';

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeDest,
  allDestinations,
  upcomingTrip,
  unit,
  isSaved,
  onToggleSave,
  onToggleUnit,
  onSelectDest,
  onExploreDest,
  onViewAllTrips,
  onOpenTrip,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredThumb, setHoveredThumb] = useState<string | null>(null);

  // Smooth spring-damped pointer parallax for 3D tactile depth
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 110, damping: 18 });
  const smy = useSpring(my, { stiffness: 110, damping: 18 });

  const heroRotateY = useTransform(smx, [-0.5, 0.5], [-1.2, 1.2]);
  const heroRotateX = useTransform(smy, [-0.5, 0.5], [1.0, -1.0]);
  const weatherX = useTransform(smx, [-0.5, 0.5], [-3, 3]);
  const weatherY = useTransform(smy, [-0.5, 0.5], [-3, 3]);
  const paintX = useTransform(smx, [-0.5, 0.5], [5, -5]);
  const paintY = useTransform(smy, [-0.5, 0.5], [4, -4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const displayTemp =
    unit === 'C' ? `${activeDest.tempC}°` : `${Math.round((activeDest.tempC * 9) / 5 + 32)}°`;

  const otherThumbs = allDestinations.slice(0, 3);

  return (
    <section
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-stage"
      style={{ perspective: 1200 }}
    >
      {/* Hidden SVG ClipPath Definitions (objectBoundingBox responsive!) */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
        <defs>
          <clipPath id="wander-hero-clip" clipPathUnits="objectBoundingBox">
            <path d={HERO_BLOB_PATH} />
          </clipPath>
          <clipPath id="wander-weather-clip" clipPathUnits="objectBoundingBox">
            <path d={WEATHER_BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Handwritten "Let's Explore ☀" Floating Accent in the Upper-Right Valley */}
      <motion.div
        className="lets-explore-doodle"
        initial={{ opacity: 0, rotate: -12, y: 6 }}
        animate={{ opacity: 1, rotate: -9, y: 0 }}
        transition={{ delay: 0.35, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          top: -6,
          right: '24%',
          zIndex: 12,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div
            className="font-script"
            style={{
              fontSize: 'clamp(1.75rem, 2.3vw, 2.35rem)',
              lineHeight: 0.84,
              color: '#1e4e7c',
              fontWeight: 700,
              textAlign: 'center',
              textShadow: '0 2px 10px rgba(255,255,255,0.8)',
            }}
          >
            Let’s
            <br />
            Explore
          </div>
          {/* Hand-sketched Sun Accent */}
          <svg
            width="38"
            height="38"
            viewBox="0 0 40 40"
            style={{ marginTop: -12, marginLeft: -2 }}
          >
            <circle cx="20" cy="20" r="8" fill="#f7c844" />
            <g stroke="#f5b93b" strokeWidth="2.4" strokeLinecap="round">
              <line x1="20" y1="4" x2="20" y2="8.5" />
              <line x1="20" y1="31.5" x2="20" y2="36" />
              <line x1="4" y1="20" x2="8.5" y2="20" />
              <line x1="31.5" y1="20" x2="36" y2="20" />
              <line x1="8.7" y1="8.7" x2="11.8" y2="11.8" />
              <line x1="28.2" y1="28.2" x2="31.3" y2="31.3" />
              <line x1="31.3" y1="8.7" x2="28.2" y2="11.8" />
              <line x1="11.8" y1="28.2" x2="8.7" y2="31.3" />
            </g>
          </svg>
        </div>
        {/* Animated hand-drawn underline strokes */}
        <svg width="88" height="16" viewBox="0 0 88 16" fill="none" style={{ marginTop: 2 }}>
          <motion.path
            d="M10 7 C 32 2, 56 3, 76 6"
            stroke="#1e4e7c"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.9, duration: 0.75, ease: 'easeOut' }}
          />
          <motion.path
            d="M22 12 C 38 9, 54 10, 66 12"
            stroke="#1e4e7c"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.15, duration: 0.6, ease: 'easeOut' }}
          />
        </svg>
      </motion.div>

      {/* Main Organic Wavy Hero Card */}
      <motion.div
        className="hero-blob-wrapper"
        initial={{ opacity: 0, scale: 0.97, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          rotateY: heroRotateY,
          rotateX: heroRotateX,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Outer Thick Cream Sculpted Frame (uniform non-scaling stroke) */}
        <svg
          className="hero-blob-svg"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          style={{ zIndex: 1, overflow: 'visible' }}
        >
          <path
            d={HERO_BLOB_PATH}
            fill="#faf7f1"
            stroke="#faf7f1"
            strokeWidth="20"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Clipped Living Impasto Painting + Content */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: 'url(#wander-hero-clip)',
            WebkitClipPath: 'url(#wander-hero-clip)',
            zIndex: 2,
            overflow: 'hidden',
            backgroundColor: '#2c5988',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDest.id}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                inset: -16,
                x: paintX,
                y: paintY,
              }}
            >
              <img
                src={activeDest.heroImage}
                alt={`${activeDest.name}, ${activeDest.country}`}
                className="painting-live"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Painterly Legibility Scrim on Left/Top */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(ellipse at 22% 30%, rgba(16, 46, 82, 0.62) 0%, rgba(20, 56, 94, 0.28) 44%, rgba(0, 0, 0, 0.04) 76%)',
              pointerEvents: 'none',
            }}
          />

          {/* Calm painterly atmosphere overlay */}

          {/* Hero Typography Overlay */}
          <div
            style={{
              position: 'relative',
              zIndex: 5,
              padding: 'clamp(42px, 5vw, 64px) clamp(38px, 4.5vw, 64px)',
              maxWidth: '470px',
              color: '#fff',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${activeDest.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'rgba(255, 252, 244, 0.9)',
                    marginBottom: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 1.5,
                      background: 'rgba(255, 240, 195, 0.85)',
                      borderRadius: 2,
                    }}
                  />
                  Featured Destination
                </div>

                <h2
                  className="font-display"
                  style={{
                    fontSize: 'clamp(2.35rem, 4vw, 3.6rem)',
                    fontWeight: 700,
                    lineHeight: 0.98,
                    letterSpacing: '-0.02em',
                    textShadow: '0 6px 24px rgba(10, 28, 52, 0.34)',
                  }}
                >
                  {activeDest.name}
                </h2>
                <div
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.3rem, 1.9vw, 1.75rem)',
                    fontWeight: 500,
                    color: 'rgba(255, 252, 244, 0.95)',
                    marginTop: 4,
                    textShadow: '0 4px 16px rgba(10, 28, 52, 0.28)',
                  }}
                >
                  {activeDest.country}
                </div>

                <p
                  style={{
                    marginTop: 14,
                    fontSize: 14.5,
                    lineHeight: 1.5,
                    color: 'rgba(255, 253, 248, 0.92)',
                    maxWidth: 270,
                    fontWeight: 450,
                    textShadow: '0 2px 12px rgba(10, 28, 52, 0.36)',
                  }}
                >
                  {activeDest.tagline}
                </p>

                <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <motion.button
                    type="button"
                    onClick={() => onExploreDest(activeDest)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="glass-cta"
                    style={{
                      padding: '12px 24px',
                      borderRadius: 999,
                      fontSize: 14,
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      transition: 'background 0.25s ease, box-shadow 0.25s ease',
                    }}
                  >
                    Explore Now
                    <ArrowRight size={16} strokeWidth={2.2} />
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={() => onToggleSave(activeDest.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={isSaved ? 'Remove from saved' : 'Save destination'}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 999,
                      background: isSaved ? 'rgba(255, 248, 246, 0.95)' : 'rgba(255, 255, 255, 0.22)',
                      backdropFilter: 'blur(8px)',
                      border: '1.5px solid rgba(255, 255, 255, 0.6)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isSaved ? '#e04f5f' : '#ffffff',
                      boxShadow: '0 8px 20px rgba(10, 28, 52, 0.18)',
                    }}
                  >
                    <Heart size={18} fill={isSaved ? '#e04f5f' : 'none'} strokeWidth={2.1} />
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Crisp Inner Cream Bevel Ring */}
        <svg
          className="hero-blob-svg"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          style={{ zIndex: 4, overflow: 'visible' }}
        >
          <path
            d={HERO_BLOB_PATH}
            fill="none"
            stroke="rgba(255, 253, 249, 0.92)"
            strokeWidth="3"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Bottom-Left Circular Destination Preview Thumbnails + "+" */}
        <div
          style={{
            position: 'absolute',
            left: 'clamp(24px, 4vw, 44px)',
            bottom: 'clamp(16px, 3vw, 28px)',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {otherThumbs.map((dest) => {
            const isCurrent = dest.id === activeDest.id;
            return (
              <motion.button
                key={dest.id}
                type="button"
                onClick={() => onSelectDest(dest)}
                onMouseEnter={() => setHoveredThumb(dest.id)}
                onMouseLeave={() => setHoveredThumb(null)}
                whileHover={{ y: -5, scale: 1.09 }}
                whileTap={{ scale: 0.94 }}
                aria-label={`Switch hero to ${dest.name}`}
                style={{
                  position: 'relative',
                  width: 56,
                  height: 56,
                  borderRadius: 999,
                  padding: 3,
                  background: isCurrent
                    ? 'linear-gradient(145deg, #f5c961, #ffffff)'
                    : '#faf7f1',
                  boxShadow: isCurrent
                    ? '0 10px 22px rgba(27, 63, 107, 0.34), 0 0 0 2px rgba(255,255,255,0.9)'
                    : '0 8px 18px rgba(32, 28, 22, 0.2)',
                  flexShrink: 0,
                }}
              >
                <img
                  src={dest.cardImage}
                  alt={dest.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 999,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <AnimatePresence>
                  {hoveredThumb === dest.id && (
                    <motion.span
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.9 }}
                      style={{
                        position: 'absolute',
                        bottom: 'calc(100% + 8px)',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        whiteSpace: 'nowrap',
                        padding: '4px 10px',
                        borderRadius: 99,
                        background: 'rgba(23, 44, 72, 0.92)',
                        color: '#fff',
                        fontSize: 11,
                        fontWeight: 600,
                        boxShadow: '0 6px 14px rgba(0,0,0,0.2)',
                      }}
                    >
                      {dest.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
          <motion.button
            type="button"
            onClick={() => onExploreDest(activeDest)}
            whileHover={{ scale: 1.12, rotate: 90 }}
            whileTap={{ scale: 0.92 }}
            aria-label="More destination photos"
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: 'linear-gradient(155deg, #ffffff 0%, #f1ece2 100%)',
              border: '2px solid #faf7f1',
              boxShadow: '0 8px 18px rgba(32, 28, 22, 0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1b3f6b',
            }}
          >
            <Plus size={19} strokeWidth={2.4} />
          </motion.button>
        </div>
      </motion.div>

      {/* Right Column: Nestled Organic Weather Blob + Overlapping Upcoming Trip */}
      <div className="hero-right-col">
        {/* Organic Weather Teardrop Widget */}
        <motion.button
          type="button"
          onClick={onToggleUnit}
          className="weather-blob-wrapper"
          initial={{ opacity: 0, scale: 0.88, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.03, y: -3 }}
          whileTap={{ scale: 0.97 }}
          style={{
            x: weatherX,
            y: weatherY,
            display: 'block',
            textAlign: 'left',
          }}
          title="Click to toggle °C / °F"
        >
          {/* Outer Sculpted Cream Backing (uniform non-scaling stroke) */}
          <svg
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              zIndex: 1,
              overflow: 'visible',
            }}
          >
            <path
              d={WEATHER_BLOB_PATH}
              fill="#faf7f1"
              stroke="#faf7f1"
              strokeWidth="18"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Clipped Impasto Sky Painting */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: 'url(#wander-weather-clip)',
              WebkitClipPath: 'url(#wander-weather-clip)',
              zIndex: 2,
              overflow: 'hidden',
              backgroundColor: '#2d76b8',
            }}
          >
            <img
              src="/images/weather-sky.jpg"
              alt="Sunny painted sky"
              className="painting-live-alt"
              style={{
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
                  'radial-gradient(circle at 28% 54%, rgba(16, 62, 114, 0.44) 0%, rgba(16, 62, 114, 0.08) 65%)',
              }}
            />

            {/* Subtle warm golden sun glow */}
            <div
              style={{
                position: 'absolute',
                top: '4%',
                right: '6%',
                width: 82,
                height: 82,
                borderRadius: 999,
                background: 'radial-gradient(circle, rgba(255, 240, 148, 0.28) 0%, rgba(255, 200, 72, 0) 70%)',
                pointerEvents: 'none',
              }}
            />

        {/* Weather Info */}
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '44px 20px 22px 26px',
                color: '#fff',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeDest.id}-${unit}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    style={{
                      fontSize: 'clamp(2.5rem, 3.6vw, 3.35rem)',
                      fontWeight: 600,
                      lineHeight: 0.95,
                      letterSpacing: '-0.04em',
                      textShadow: '0 4px 16px rgba(10, 42, 78, 0.36)',
                    }}
                  >
                    {displayTemp}
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 500,
                      marginTop: 4,
                      color: 'rgba(255, 255, 255, 0.95)',
                      textShadow: '0 2px 10px rgba(10, 42, 78, 0.35)',
                    }}
                  >
                    {activeDest.weather}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Location Pill */}
              <div
                style={{
                  marginTop: 'auto',
                  alignSelf: 'center',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: 'rgba(255, 252, 246, 0.92)',
                  color: '#1c2f47',
                  fontSize: 11.5,
                  fontWeight: 600,
                  boxShadow: '0 6px 14px rgba(15, 38, 66, 0.2)',
                  whiteSpace: 'nowrap',
                }}
              >
                <MapPin size={12} color="#1b3f6b" fill="#1b3f6b" fillOpacity={0.18} />
                {activeDest.name}, {activeDest.country}
              </div>
            </div>
          </div>

          {/* Inner Cream Stroke Rim */}
          <svg
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              zIndex: 3,
              overflow: 'visible',
              pointerEvents: 'none',
            }}
          >
            <path
              d={WEATHER_BLOB_PATH}
              fill="none"
              stroke="rgba(255, 253, 249, 0.9)"
              strokeWidth="3"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </motion.button>

        {/* Overlapping Upcoming Trip Card */}
        <motion.div
          className="upcoming-overlap clay-panel"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          style={{
            padding: '18px 18px 18px 20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1a2a3f', letterSpacing: '-0.02em' }}>
              Upcoming Trip
            </h3>
            <button
              type="button"
              onClick={onViewAllTrips}
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: '#2b5f9a',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              View All <ArrowRight size={13} />
            </button>
          </div>

          <div
            onClick={() => onOpenTrip(upcomingTrip)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpenTrip(upcomingTrip)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 13,
              cursor: 'pointer',
            }}
          >
            <img
              src={upcomingTrip.image}
              alt={upcomingTrip.title}
              style={{
                width: 68,
                height: 74,
                borderRadius: 16,
                objectFit: 'cover',
                border: '2px solid #fff',
                boxShadow: '0 8px 16px rgba(32, 42, 58, 0.14)',
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 14.5,
                  fontWeight: 700,
                  color: '#1a2a3f',
                  letterSpacing: '-0.015em',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {upcomingTrip.title}
              </div>
              <div
                style={{
                  marginTop: 6,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12,
                  color: '#5a687a',
                  fontWeight: 500,
                }}
              >
                <Calendar size={13} color="#3a4c63" />
                {upcomingTrip.dateRange}
              </div>
              <div
                style={{
                  marginTop: 5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12,
                  color: '#5a687a',
                  fontWeight: 500,
                }}
              >
                <Users size={13} color="#3a4c63" />
                {upcomingTrip.travelers} People
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.12, x: 2 }}
              whileTap={{ scale: 0.92 }}
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                background: 'linear-gradient(155deg, #f3f0e8 0%, #e6dfd1 100%)',
                border: '1.5px solid #fff',
                boxShadow: '0 5px 12px rgba(71, 61, 46, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1a2a3f',
                flexShrink: 0,
              }}
            >
              <ChevronRight size={17} strokeWidth={2.2} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

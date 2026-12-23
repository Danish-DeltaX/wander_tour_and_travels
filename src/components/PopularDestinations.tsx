import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Heart, Star } from 'lucide-react';
import { Destination } from '../data/travelData';

interface PopularDestinationsProps {
  destinations: Destination[];
  activeId: string;
  savedIds: string[];
  onSelectHero: (dest: Destination) => void;
  onOpenDetail: (dest: Destination) => void;
  onToggleSave: (id: string) => void;
  onViewAll: () => void;
}

export const PopularDestinations: React.FC<PopularDestinationsProps> = ({
  destinations,
  activeId,
  savedIds,
  onSelectHero,
  onOpenDetail,
  onToggleSave,
  onViewAll,
}) => {
  return (
    <motion.section
      className="destinations-shelf clay-panel-soft"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.38, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header Row */}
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
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.45rem, 2.1vw, 1.85rem)',
              fontWeight: 700,
              color: '#19293e',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            Popular Destinations
          </h2>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 3 }}>
            Handpicked places for your next adventure.
          </p>
        </div>

        <motion.button
          type="button"
          onClick={onViewAll}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="clay-pill"
          style={{
            padding: '8px 16px',
            borderRadius: 999,
            fontSize: 12.5,
            fontWeight: 600,
            color: '#1e4a7d',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          View All <ArrowRight size={13} />
        </motion.button>
      </div>

      {/* 4 Sculpted Painterly Destination Cards */}
      <div className="destinations-grid">
        {destinations.slice(0, 4).map((dest, idx) => {
          const isCurrent = dest.id === activeId;
          const isSaved = savedIds.includes(dest.id);

          return (
            <motion.article
              key={dest.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.35 + idx * 0.06,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => onSelectHero(dest)}
              className="editorial-card"
              style={{
                background: 'linear-gradient(160deg, #fdfbf7 0%, #f3efe6 100%)',
                borderRadius: 26,
                padding: 10,
                border: isCurrent
                  ? '2px solid rgba(30, 74, 125, 0.34)'
                  : '2px solid rgba(255, 255, 255, 0.95)',
                boxShadow: isCurrent
                  ? '0 16px 30px rgba(27, 63, 107, 0.14), inset 0 1px 0 rgba(255,255,255,1)'
                  : '0 10px 22px rgba(71, 61, 46, 0.07), inset 0 1px 0 rgba(255,255,255,0.92)',
                cursor: 'pointer',
              }}
            >
              {/* Image Window */}
              <div
                style={{
                  position: 'relative',
                  height: 152,
                  borderRadius: 19,
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.08)',
                }}
              >
                <img
                  src={dest.cardImage}
                  alt={dest.name}
                  className="zoom-img"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                {/* Favorite heart pill */}
                <motion.button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave(dest.id);
                  }}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.88 }}
                  aria-label={isSaved ? 'Remove from saved' : 'Save destination'}
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    width: 30,
                    height: 30,
                    borderRadius: 999,
                    background: 'rgba(255, 252, 246, 0.88)',
                    backdropFilter: 'blur(6px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isSaved ? '#e04f5f' : '#3a4c63',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.14)',
                  }}
                >
                  <Heart size={14} fill={isSaved ? '#e04f5f' : 'none'} strokeWidth={2.2} />
                </motion.button>
              </div>

              {/* Card Body */}
              <div style={{ padding: '12px 6px 6px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <h3
                      style={{
                        fontSize: 15.5,
                        fontWeight: 700,
                        color: '#19293e',
                        letterSpacing: '-0.02em',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {dest.name}
                    </h3>
                    <div style={{ fontSize: 12.5, color: '#617082', marginTop: 1 }}>
                      {dest.country}
                    </div>
                  </div>

                  {/* Soft blue circular chevron */}
                  <motion.button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDetail(dest);
                    }}
                    whileHover={{ scale: 1.14, x: 2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`View ${dest.name} details`}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 999,
                      background: isCurrent
                        ? 'linear-gradient(155deg, #275182 0%, #17365d 100%)'
                        : 'linear-gradient(155deg, #eaf3fa 0%, #d4e6f5 100%)',
                      border: '1.5px solid rgba(255,255,255,0.9)',
                      boxShadow: isCurrent
                        ? '0 8px 16px rgba(23, 54, 93, 0.28)'
                        : '0 4px 10px rgba(42, 92, 145, 0.14)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isCurrent ? '#ffffff' : '#1b3f6b',
                      flexShrink: 0,
                    }}
                  >
                    <ChevronRight size={17} strokeWidth={2.3} />
                  </motion.button>
                </div>

                {/* Rating Footer */}
                <div
                  style={{
                    marginTop: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: '#19293e',
                    }}
                  >
                    <Star size={14} fill="#f5b93b" color="#f5b93b" />
                    {dest.rating.toFixed(1)}
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#7a8797' }}>
                    {dest.flightDuration}
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';

interface TopBarProps {
  unit: 'C' | 'F';
  onToggleUnit: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ unit, onToggleUnit }) => {
  return (
    <motion.header
      className="top-header-row"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        marginBottom: 14,
        position: 'relative',
        zIndex: 20,
      }}
    >
      <div style={{ paddingLeft: 4 }}>
        <h1
          style={{
            fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#19293e',
            lineHeight: 1.12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          Hello, Explorer{' '}
          <span className="wave-hand" role="img" aria-label="wave">
            👋
          </span>
        </h1>
        <p
          style={{
            marginTop: 4,
            fontSize: 14.5,
            color: '#5a687a',
            fontWeight: 450,
            letterSpacing: '-0.01em',
          }}
        >
          Discover new places, create unforgettable memories.
        </p>
      </div>

      <button
        type="button"
        onClick={onToggleUnit}
        title="Switch temperature unit"
        className="clay-pill"
        style={{
          height: 38,
          padding: '0 13px',
          borderRadius: 99,
          fontSize: 12.5,
          fontWeight: 700,
          color: '#1b3f6b',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexShrink: 0,
        }}
      >
        <span style={{ opacity: unit === 'C' ? 1 : 0.42 }}>°C</span>
        <span style={{ opacity: 0.25 }}>/</span>
        <span style={{ opacity: unit === 'F' ? 1 : 0.42 }}>°F</span>
      </button>
    </motion.header>
  );
};

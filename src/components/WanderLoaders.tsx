import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* ==================================================================
   1. PRIMARY BRAND LOGO SPLASH (Initial load / browser refresh only)
   ================================================================== */
export const BrandSplashLoader: React.FC<{ visible: boolean }> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wander-brand-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-label="Loading Wander"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            background: 'radial-gradient(circle at 50% 42%, #faf6ee 0%, #f3efe6 55%, #e9e2d4 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          {/* Sculpted Ceramic Emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: 104,
              height: 104,
              borderRadius: 32,
              background: 'linear-gradient(155deg, #ffffff 0%, #eef4fa 100%)',
              border: '3px solid rgba(255, 255, 255, 0.96)',
              boxShadow:
                '0 20px 44px rgba(27, 63, 107, 0.14), 0 6px 16px rgba(71, 61, 46, 0.08), inset 0 2px 6px rgba(255, 255, 255, 0.95)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Hand-drawn Animated Wander Wave Mark */}
            <svg width="58" height="44" viewBox="0 0 32 24" fill="none">
              <motion.path
                d="M2 13C6 7 12 7 16 11C20 15 26 15 30 9"
                stroke="#1B5D9E"
                strokeWidth="3.1"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M5 18.5C9.5 14 14 14 18 17C22 20 25.5 19.5 29 15.5"
                stroke="#4CA6E0"
                strokeWidth="2.6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </motion.div>

          {/* Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display"
            style={{
              marginTop: 22,
              fontSize: 'clamp(2.1rem, 4vw, 2.75rem)',
              fontWeight: 700,
              color: '#1b3f6b',
              letterSpacing: '-0.025em',
              lineHeight: 1.05,
            }}
          >
            Wander
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.45 }}
            style={{
              marginTop: 6,
              fontSize: 13.5,
              fontWeight: 500,
              color: '#637184',
              letterSpacing: '0.02em',
            }}
          >
            Curated journeys & coastal escapes
          </motion.p>

          {/* Minimalist Ceramic Loading Track */}
          <div
            style={{
              marginTop: 26,
              width: 168,
              height: 4,
              borderRadius: 999,
              background: 'rgba(27, 63, 107, 0.12)',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.18, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 999,
                background: 'linear-gradient(90deg, #4ca6e0 0%, #1b3f6b 100%)',
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ==================================================================
   2. SECONDARY AIRPLANE ROUTE TRANSITION (Tab & Section changes only)
   ================================================================== */
export const AirplaneRouteLoader: React.FC<{ visible: boolean; label: string }> = ({
  visible,
  label,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wander-plane-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9990,
            background: 'rgba(244, 240, 231, 0.84)',
            backdropFilter: 'blur(9px)',
            WebkitBackdropFilter: 'blur(9px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            pointerEvents: 'none',
          }}
        >
          {/* Compact Sculpted Flight Card */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'linear-gradient(155deg, #fdfbf7 0%, #f3eee3 100%)',
              border: '2px solid rgba(255, 255, 255, 0.95)',
              borderRadius: 28,
              padding: '22px 30px 20px',
              boxShadow: '0 18px 40px rgba(45, 39, 30, 0.12), inset 0 2px 0 rgba(255, 255, 255, 0.95)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 270,
            }}
          >
            <svg width="210" height="72" viewBox="0 0 210 72" fill="none" style={{ overflow: 'visible' }}>
              {/* Subtle base dashed route */}
              <path
                d="M 18 52 Q 105 -4 192 52"
                stroke="rgba(27, 63, 107, 0.18)"
                strokeWidth="2.2"
                strokeDasharray="5 6"
                strokeLinecap="round"
              />
              {/* Animated cobalt path fill */}
              <motion.path
                id="wander-route-loader-arc"
                d="M 18 52 Q 105 -4 192 52"
                stroke="#1b3f6b"
                strokeWidth="2.4"
                strokeDasharray="5 6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.62, ease: [0.4, 0, 0.2, 1] }}
              />

              {/* Origin & Destination Golden Pin Dots */}
              <circle cx="18" cy="52" r="5" fill="#f5b93b" stroke="#ffffff" strokeWidth="2" />
              <circle cx="192" cy="52" r="5" fill="#1b3f6b" stroke="#ffffff" strokeWidth="2" />

              {/* Gliding Miniature Airplane oriented strictly along the arc */}
              <g>
                <animateMotion dur="0.68s" fill="freeze" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
                  <mpath href="#wander-route-loader-arc" />
                </animateMotion>
                <path
                  d="M -9 -6.5 L 11 0 L -9 6.5 L -5 0 Z"
                  fill="#1b3f6b"
                  stroke="#fdfbf7"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </g>
            </svg>

            <div
              style={{
                marginTop: 6,
                fontSize: 13,
                fontWeight: 600,
                color: '#1b3f6b',
                letterSpacing: '-0.01em',
              }}
            >
              {label}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

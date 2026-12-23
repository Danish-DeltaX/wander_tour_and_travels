import React from 'react';
import { motion } from 'framer-motion';
import { Home, Compass, Map, Heart, User } from 'lucide-react';

export type NavTab = 'home' | 'explore' | 'trips' | 'saved' | 'profile';

interface SidebarProps {
  activeTab: NavTab;
  onSelect: (tab: NavTab) => void;
  savedCount: number;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'trips', label: 'Trips', icon: Map },
  { id: 'saved', label: 'Saved', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onSelect, savedCount }) => {
  return (
    <>
      {/* Desktop Floating Vertical Pill Sidebar */}
      <motion.aside
        className="wander-sidebar clay-panel"
        initial={{ opacity: 0, x: -28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
      >
        {/* Wander Brand Mark */}
        <button
          type="button"
          onClick={() => onSelect('home')}
          className="group flex flex-col items-center gap-1.5"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            marginTop: '4px',
          }}
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: -3 }}
            whileTap={{ scale: 0.94 }}
            style={{
              width: 48,
              height: 48,
              borderRadius: 16,
              background: 'linear-gradient(155deg, #f0f6fc 0%, #dbe9f7 100%)',
              border: '1.5px solid rgba(255,255,255,0.95)',
              boxShadow: '0 6px 14px rgba(38, 87, 143, 0.14), inset 0 2px 3px rgba(255,255,255,0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Wave logo mark matching Wander design */}
            <svg width="28" height="22" viewBox="0 0 32 24" fill="none">
              <motion.path
                d="M2 13C6 7 12 7 16 11C20 15 26 15 30 9"
                stroke="#1E74B8"
                strokeWidth="3.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
              <motion.path
                d="M5 18.5C9.5 14 14 14 18 17C22 20 25.5 19.5 29 15.5"
                stroke="#4CA6E0"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.2, ease: 'easeOut' }}
              />
            </svg>
          </motion.div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: '#1E6AA8',
              letterSpacing: '-0.01em',
            }}
          >
            Wander
          </span>
        </button>

        {/* Nav Links */}
        <nav
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            width: '100%',
            margin: 'auto 0',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  position: 'relative',
                  width: 68,
                  height: 70,
                  borderRadius: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  color: isActive ? '#ffffff' : '#2a394e',
                  transition: 'color 0.25s ease',
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 22,
                      background: 'linear-gradient(160deg, #275182 0%, #17365d 100%)',
                      boxShadow: '0 12px 24px rgba(23, 54, 93, 0.34), inset 0 1px 1px rgba(255,255,255,0.32)',
                      zIndex: 0,
                    }}
                  />
                )}
                {!isActive && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 22,
                      background: 'linear-gradient(160deg, rgba(255,255,255,0.75) 0%, rgba(242,237,228,0.55) 100%)',
                      border: '1px solid rgba(255,255,255,0.7)',
                      boxShadow: '0 5px 12px rgba(71,61,46,0.05)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1, display: 'flex' }}>
                  <Icon size={21} strokeWidth={isActive ? 2.2 : 1.85} />
                </span>
                <span
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    fontSize: 11.5,
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {item.label}
                </span>

                {/* Saved count badge */}
                {item.id === 'saved' && savedCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{
                      position: 'absolute',
                      top: 7,
                      right: 9,
                      zIndex: 2,
                      minWidth: 16,
                      height: 16,
                      borderRadius: 99,
                      padding: '0 4px',
                      background: isActive ? '#f5b93b' : '#1b3f6b',
                      color: isActive ? '#17365d' : '#fff',
                      fontSize: 9.5,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
                    }}
                  >
                    {savedCount}
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Bottom tiny dot accent for visual balance */}
        <div
          style={{
            width: 30,
            height: 4,
            borderRadius: 99,
            background: 'linear-gradient(90deg, rgba(27,63,107,0.18), rgba(27,63,107,0.06))',
          }}
        />
      </motion.aside>

      {/* Mobile Bottom Floating Navigation */}
      <nav className="mobile-nav clay-panel" aria-label="Mobile navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
                padding: '8px 12px',
                borderRadius: 20,
                color: isActive ? '#fff' : '#3a495d',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="mobileActivePill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 20,
                    background: 'linear-gradient(160deg, #275182 0%, #17365d 100%)',
                    boxShadow: '0 8px 16px rgba(23, 54, 93, 0.28)',
                  }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1, display: 'flex' }}>
                <Icon size={18} strokeWidth={2} />
              </span>
              <span style={{ position: 'relative', zIndex: 1, fontSize: 10, fontWeight: 600 }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

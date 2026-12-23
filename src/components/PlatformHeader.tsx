import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, User } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { GlobalSearchModal } from './GlobalSearchModal';

export const PlatformHeader: React.FC = () => {
  const { state } = useWander();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);

  const isAdmin = location.pathname.startsWith('/admin');
  const isAccount = location.pathname.startsWith('/account');
  const isPartner = location.pathname.startsWith('/partners');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navItems = [
    { to: '/', label: 'Discover' },
    { to: '/destinations', label: 'Destinations' },
    { to: '/packages', label: 'Packages' },
    { to: '/planner', label: 'Plan a Trip' },
  ];

  const isLinkActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/planner') {
      return (
        location.pathname.startsWith('/planner') ||
        location.pathname.startsWith('/itinerary-builder') ||
        location.pathname.startsWith('/ai')
      );
    }
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <header className="platform-topbar">
        <div className="platform-topbar-inner">
          {/* Clean Brand Mark */}
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              textDecoration: 'none',
              color: '#1b3f6b',
              fontWeight: 800,
              fontSize: 17,
              letterSpacing: '-0.025em',
              flexShrink: 0,
            }}
          >
            <svg width="24" height="19" viewBox="0 0 32 24" fill="none">
              <path d="M2 13C6 7 12 7 16 11C20 15 26 15 30 9" stroke="#1E74B8" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M5 18.5C9.5 14 14 14 18 17C22 20 25.5 19.5 29 15.5" stroke="#4CA6E0" strokeWidth="2.8" strokeLinecap="round" />
            </svg>
            <span>Wander</span>
          </Link>

          {/* Calm Primary Navigation (4 concise destinations) */}
          {!isAdmin && !isPartner && (
            <nav className="platform-nav-links" aria-label="Primary navigation">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`platform-nav-link ${isLinkActive(item.to) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          {isAdmin && (
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#3b4b5f' }}>
              Admin Console <span style={{ opacity: 0.45, margin: '0 6px' }}>·</span>
              <span style={{ color: '#1b3f6b' }}>{state.activeStaffRole}</span>
            </div>
          )}

          {isPartner && (
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#1b3f6b' }}>
              Partner Portal
            </div>
          )}

          {/* Minimal Right Controls (3 clean items only) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search platform"
              title="Search (⌘K)"
              style={{
                width: 36,
                height: 36,
                borderRadius: 999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#324459',
                background: 'rgba(255,255,255,0.78)',
                border: '1px solid rgba(26,42,63,0.1)',
                cursor: 'pointer',
              }}
            >
              <Search size={15} />
            </button>

            <Link
              to="/account"
              aria-label="My account"
              title="My Account"
              style={{
                width: 36,
                height: 36,
                borderRadius: 999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isAccount ? '#fff' : '#324459',
                background: isAccount ? '#1b3f6b' : 'rgba(255,255,255,0.78)',
                border: '1px solid rgba(26,42,63,0.1)',
                textDecoration: 'none',
              }}
            >
              <User size={15} />
            </Link>

            <select
              value={isAdmin ? 'admin' : isPartner ? 'partner' : isAccount ? 'account' : 'public'}
              onChange={(e) => {
                const v = e.target.value;
                if (v === 'public') navigate('/');
                if (v === 'account') navigate('/account');
                if (v === 'admin') navigate('/admin');
                if (v === 'partner') navigate('/partners/agent');
              }}
              aria-label="Switch view"
              style={{
                height: 36,
                padding: '0 12px',
                borderRadius: 999,
                border: '1px solid rgba(27,63,107,0.18)',
                background: isAdmin ? '#1b3f6b' : '#ffffff',
                color: isAdmin ? '#ffffff' : '#1b3f6b',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <option value="public" style={{ color: '#1a2a3f', background: '#fff' }}>Website</option>
              <option value="account" style={{ color: '#1a2a3f', background: '#fff' }}>My Trips</option>
              <option value="admin" style={{ color: '#1a2a3f', background: '#fff' }}>Admin</option>
              <option value="partner" style={{ color: '#1a2a3f', background: '#fff' }}>Partners</option>
            </select>
          </div>
        </div>
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const PlanningTabs: React.FC = () => {
  const { pathname } = useLocation();
  const tabs = [
    { to: '/planner', label: 'Guided Planner' },
    { to: '/itinerary-builder', label: 'Itinerary Builder' },
    { to: '/ai', label: 'AI Concierge (Demo)' },
  ];
  return (
    <div className="planning-subtabs">
      {tabs.map((t) => (
        <Link
          key={t.to}
          to={t.to}
          className={`planning-subtab ${pathname.startsWith(t.to) ? 'active' : ''}`}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
};

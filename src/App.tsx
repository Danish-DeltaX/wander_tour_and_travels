import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { WanderProvider, useWander } from './store/WanderStore';
import { PlatformHeader } from './components/PlatformHeader';
import { AirplaneRouteLoader, BrandSplashLoader } from './components/WanderLoaders';
import { HomeDiscoveryPage } from './pages/HomeDiscoveryPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { TripPlannerPage } from './pages/TripPlannerPage';
import { ItineraryBuilderPage } from './pages/ItineraryBuilderPage';
import { BookingCheckoutPage } from './pages/BookingCheckoutPage';
import { ComparePackagesPage } from './pages/ComparePackagesPage';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { AccountWorkspace } from './pages/AccountWorkspace';
import { AdminWorkspace } from './pages/AdminWorkspace';
import { PartnerPortals } from './pages/PartnerPortals';

function getRouteLabel(pathname: string): string {
  if (pathname === '/') return 'Returning to Discover...';
  if (pathname.startsWith('/destinations/')) return 'Opening Destination Guide...';
  if (pathname.startsWith('/destinations')) return 'Flying to Destinations...';
  if (pathname.startsWith('/packages/')) return 'Loading Tour Itinerary...';
  if (pathname.startsWith('/packages')) return 'Preparing Tour Packages...';
  if (pathname.startsWith('/planner')) return 'Opening Trip Planner...';
  if (pathname.startsWith('/itinerary-builder')) return 'Loading Itinerary Builder...';
  if (pathname.startsWith('/book/')) return 'Preparing Booking Checkout...';
  if (pathname.startsWith('/compare')) return 'Arranging Comparison...';
  if (pathname.startsWith('/ai')) return 'Waking Travel Concierge...';
  if (pathname.startsWith('/account')) return 'Opening Your Travel Hub...';
  if (pathname.startsWith('/admin')) return 'Opening Admin Console...';
  if (pathname.startsWith('/partners')) return 'Opening Partner Portal...';
  return 'Heading to next stop...';
}

const PlatformShell: React.FC = () => {
  const { toast } = useWander();
  const { pathname } = useLocation();
  const [showSplash, setShowSplash] = useState(true);
  const [showPlane, setShowPlane] = useState(false);
  const [planeLabel, setPlaneLabel] = useState('');
  const isFirstMount = useRef(true);
  const prevPath = useRef(pathname);

  // 1. Primary Brand Logo Splash — ONLY on initial page load / browser refresh
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1450);
    return () => clearTimeout(timer);
  }, []);

  // 2. Secondary Airplane Route Transition — ONLY when switching tabs / routes
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      prevPath.current = pathname;
      return;
    }
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    window.scrollTo(0, 0);

    setPlaneLabel(getRouteLabel(pathname));
    setShowPlane(true);
    const timer = setTimeout(() => setShowPlane(false), 680);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div style={{ minHeight: '100vh' }}>
      <BrandSplashLoader visible={showSplash} />
      <AirplaneRouteLoader visible={showPlane && !showSplash} label={planeLabel} />

      <PlatformHeader />
      <Routes>
        <Route path="/" element={<HomeDiscoveryPage />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/packages/:slug" element={<PackageDetailPage />} />
        <Route path="/planner" element={<TripPlannerPage />} />
        <Route path="/itinerary-builder" element={<ItineraryBuilderPage />} />
        <Route path="/book/:packageId" element={<BookingCheckoutPage />} />
        <Route path="/compare" element={<ComparePackagesPage />} />
        <Route path="/ai" element={<AIAssistantPage />} />
        <Route path="/account" element={<Navigate to="/account/overview" replace />} />
        <Route path="/account/:section" element={<AccountWorkspace />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/:module" element={<AdminWorkspace />} />
        <Route path="/partners" element={<Navigate to="/partners/agent" replace />} />
        <Route path="/partners/:portal" element={<PartnerPortals />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            style={{
              position: 'fixed',
              bottom: 24,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 250,
              padding: '10px 20px',
              borderRadius: 999,
              background: '#173456',
              color: '#fff',
              fontSize: 13.5,
              fontWeight: 600,
              boxShadow: '0 12px 28px rgba(17,36,58,0.28)',
              whiteSpace: 'nowrap',
            }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <WanderProvider>
        <PlatformShell />
      </WanderProvider>
    </BrowserRouter>
  );
}

export default App;

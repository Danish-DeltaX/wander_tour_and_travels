import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { DESTINATIONS, Destination, INITIAL_TRIPS, Trip } from '../data/travelData';
import { NavTab, Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';
import { HeroSection } from '../components/HeroSection';
import { PopularDestinations } from '../components/PopularDestinations';
import { BottomBento, QuickActionKind } from '../components/BottomBento';
import { DetailModal, ModalState } from '../components/DetailModal';
import { HomeTourSections } from '../components/HomeTourSections';
import { GuideReaderModal, TourBookingModal } from '../components/TourBookingModal';
import { TourPackage, TravelGuide } from '../data/toursData';
import { useWander } from '../store/WanderStore';

export const HomeDiscoveryPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, notify, toggleTempUnit, createBooking, toggleWishlist } = useWander();
  const [activeDestId, setActiveDestId] = useState<string>('santorini');
  const [savedIds, setSavedIds] = useState<string[]>(['santorini', 'interlaken']);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [bookingTour, setBookingTour] = useState<TourPackage | null>(null);
  const [readingGuide, setReadingGuide] = useState<TravelGuide | null>(null);
  const [showTop, setShowTop] = useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeDest = DESTINATIONS.find((d) => d.id === activeDestId) ?? DESTINATIONS[0];
  const latestBooking = state.bookings[0];
  const upcomingTrip: Trip = latestBooking
    ? {
        id: latestBooking.id,
        title: latestBooking.packageTitle,
        destinationId: latestBooking.destinationName.toLowerCase(),
        dateRange: latestBooking.departureDate,
        travelers: latestBooking.travelersCount,
        image: latestBooking.image,
        status: 'Upcoming',
        progress: 100,
        itinerary: INITIAL_TRIPS[0].itinerary,
      }
    : INITIAL_TRIPS[0];

  const handleSidebarNav = (tab: NavTab) => {
    if (tab === 'home') return;
    if (tab === 'explore') navigate('/destinations');
    if (tab === 'trips') navigate('/account/trips');
    if (tab === 'saved') navigate('/account/wishlist');
    if (tab === 'profile') navigate('/account/overview');
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const name = DESTINATIONS.find((d) => d.id === id)?.name ?? 'Destination';
      notify(exists ? `Removed ${name} from Saved` : `Saved ${name} to your postcards`);
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handleAddTrip = (dest: Destination) => {
    navigate(`/planner?dest=${encodeURIComponent(dest.name)}`);
  };

  const handleConfirmQuickBooking = (
    tour: TourPackage,
    travelers: number,
    date: string,
    total: number,
  ) => {
    const matchingStorePkg =
      state.packages.find((p) => p.id === tour.id) ??
      state.packages.find((p) => p.destinationName === tour.destination) ??
      state.packages[0];
    createBooking({
      packageId: matchingStorePkg.id,
      departureDate: date,
      travelersCount: travelers,
      roomType: 'Standard Double',
      travellerNames: ['Clara Horizon'],
      customerName: 'Clara Horizon',
      customerEmail: 'clara@wandertravel.demo',
      addons: [],
      baseSubtotal: total,
      addonsTotal: 0,
      discountAmount: 0,
      totalAmount: total,
      paymentMethod: 'Card (Simulated)',
      payNow: true,
    });
    toggleWishlist(matchingStorePkg.id);
  };

  const handleQuickAction = (kind: QuickActionKind) => {
    setModal({ type: 'quick', kind });
  };

  return (
    <div className="wander-shell">
      <Sidebar activeTab="home" onSelect={handleSidebarNav} savedCount={savedIds.length} />

      <main style={{ minWidth: 0, width: '100%' }}>
        <TopBar
          unit={state.tempUnit}
          onToggleUnit={toggleTempUnit}
        />

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <HeroSection
            activeDest={activeDest}
            allDestinations={DESTINATIONS}
            upcomingTrip={upcomingTrip}
            unit={state.tempUnit}
            isSaved={savedIds.includes(activeDest.id)}
            onToggleSave={handleToggleSave}
            onToggleUnit={toggleTempUnit}
            onSelectDest={(d) => setActiveDestId(d.id)}
            onExploreDest={(d) => navigate(`/destinations/${d.id === 'amalfi' ? 'amalfi-coast' : d.id}`)}
            onViewAllTrips={() => navigate('/account/trips')}
            onOpenTrip={() => navigate('/account/trips')}
          />

          <PopularDestinations
            destinations={DESTINATIONS}
            activeId={activeDest.id}
            savedIds={savedIds}
            onSelectHero={(d) => setActiveDestId(d.id)}
            onOpenDetail={(d) => navigate(`/destinations/${d.id === 'amalfi' ? 'amalfi-coast' : d.id}`)}
            onToggleSave={handleToggleSave}
            onViewAll={() => navigate('/destinations')}
          />

          <BottomBento
            destinations={DESTINATIONS}
            activeDest={activeDest}
            onQuickAction={handleQuickAction}
            onOpenMap={() => setModal({ type: 'map' })}
            onSelectDest={(d) => {
              setActiveDestId(d.id);
              notify(`Featured ${d.name}, ${d.country}`);
            }}
          />

          <HomeTourSections
            onBookTour={(tour) => setBookingTour(tour)}
            onReadGuide={(guide) => setReadingGuide(guide)}
            onNotify={notify}
          />
        </motion.div>
      </main>

      <DetailModal
        modal={modal}
        activeDest={activeDest}
        allDestinations={DESTINATIONS}
        unit={state.tempUnit}
        savedIds={savedIds}
        onClose={() => setModal({ type: 'none' })}
        onToggleSave={handleToggleSave}
        onAddTrip={handleAddTrip}
        onSelectDest={(d) => setActiveDestId(d.id)}
      />

      <TourBookingModal
        tour={bookingTour}
        onClose={() => setBookingTour(null)}
        onViewTrips={() => navigate('/account/bookings')}
        onConfirmBooking={handleConfirmQuickBooking}
      />

      <GuideReaderModal guide={readingGuide} onClose={() => setReadingGuide(null)} />

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className="clay-pill"
            style={{
              position: 'fixed',
              right: 22,
              bottom: 24,
              zIndex: 90,
              width: 44,
              height: 44,
              borderRadius: 999,
              color: '#1b3f6b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowUp size={18} strokeWidth={2.2} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

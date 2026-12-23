import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import {
  BookingAddon,
  BookingRecord,
  BookingStatus,
  CouponRecord,
  CustomItineraryRecord,
  LeadRecord,
  LeadStage,
  PackageRecord,
  ReviewRecord,
  StaffRole,
  SupportTicket,
  TravellerProfile,
} from '../types/platform';
import { INITIAL_PLATFORM_STATE, PlatformState } from './seedData';

const STORAGE_KEY = 'wander_platform_state_v2';
const CHANNEL_NAME = 'wander_platform_sync_v2';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function nowStamp(): string {
  return new Date().toISOString().replace('T', ' ').slice(0, 16);
}

function loadInitialState(): PlatformState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PlatformState>;
      if (parsed && Array.isArray(parsed.packages) && Array.isArray(parsed.bookings)) {
        return { ...INITIAL_PLATFORM_STATE, ...parsed };
      }
    }
  } catch {
    // Fallback to seed state
  }
  return INITIAL_PLATFORM_STATE;
}

export interface CreateBookingPayload {
  packageId: string;
  departureDate: string;
  travelersCount: number;
  roomType: BookingRecord['roomType'];
  travellerNames: string[];
  customerName: string;
  customerEmail: string;
  addons: BookingAddon[];
  couponCode?: string;
  baseSubtotal: number;
  addonsTotal: number;
  discountAmount: number;
  totalAmount: number;
  paymentMethod: 'Card (Simulated)' | 'UPI (Simulated)' | 'Bank Wire (Demo)';
  payNow: boolean;
}

interface WanderContextValue {
  state: PlatformState;
  toast: string | null;
  notify: (msg: string) => void;
  toggleTempUnit: () => void;
  setCurrency: (c: PlatformState['currency']) => void;
  setActiveStaffRole: (role: StaffRole) => void;
  toggleWishlist: (pkgId: string) => void;
  toggleCompare: (pkgId: string) => void;
  recordSearch: (term: string) => void;
  recordDestView: (destId: string) => void;
  createBooking: (payload: CreateBookingPayload) => BookingRecord;
  updateBookingStatus: (bookingId: string, status: BookingStatus, note?: string) => void;
  assignBookingStaff: (bookingId: string, staffName: string) => void;
  addBookingNote: (bookingId: string, note: string) => void;
  captureDemoPayment: (bookingId: string) => void;
  requestBookingModification: (bookingId: string, note: string) => void;
  requestBookingCancellation: (bookingId: string, reason: string) => void;
  processRefund: (refundId: string, status: 'Approved' | 'Refunded' | 'Declined') => void;
  createLeadFromPlanner: (lead: Omit<LeadRecord, 'id' | 'stage' | 'assignedTo' | 'followUpDate' | 'createdAt' | 'isDemo'>) => LeadRecord;
  updateLeadStage: (leadId: string, stage: LeadStage, note?: string) => void;
  convertLeadToBooking: (leadId: string) => BookingRecord | null;
  saveCustomItinerary: (itin: Omit<CustomItineraryRecord, 'id' | 'updatedAt' | 'shareToken'>) => CustomItineraryRecord;
  requestItineraryQuote: (itinId: string) => void;
  savePackage: (pkg: PackageRecord) => void;
  duplicatePackage: (pkgId: string) => void;
  togglePackagePublish: (pkgId: string) => void;
  saveCoupon: (coupon: CouponRecord) => void;
  toggleCouponActive: (couponId: string) => void;
  submitReview: (r: Omit<ReviewRecord, 'id' | 'status' | 'createdAt' | 'isDemo'>) => void;
  moderateReview: (reviewId: string, status: ReviewRecord['status']) => void;
  addTraveller: (t: Omit<TravellerProfile, 'id' | 'isDemo'>) => void;
  removeTraveller: (id: string) => void;
  createTicket: (t: Omit<SupportTicket, 'id' | 'reference' | 'status' | 'createdAt' | 'isDemo'>) => void;
  updateTicket: (id: string, status: SupportTicket['status'], reply?: string) => void;
  markNotificationsRead: (audience: 'customer' | 'admin') => void;
  toggleHotelStatus: (hotelId: string) => void;
  toggleTransportStatus: (transportId: string) => void;
  toggleVendorVerified: (vendorId: string) => void;
  cycleCampaignStatus: (campaignId: string) => void;
  toggleGuidePublished: (guideId: string) => void;
  updateStaffRole: (staffId: string, newRole: StaffRole) => void;
  updateCustomerProfile: (patch: { name: string; email: string; phone: string; city: string }) => void;
  resetDemoData: () => void;
}

const WanderContext = createContext<WanderContextValue | null>(null);

export const WanderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PlatformState>(loadInitialState);
  const [toast, setToast] = useState<string | null>(null);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const ignoreNextBroadcast = useRef(false);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  // Persist & cross-tab sync via BroadcastChannel
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!ignoreNextBroadcast.current && channelRef.current) {
        channelRef.current.postMessage(state);
      }
      ignoreNextBroadcast.current = false;
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel(CHANNEL_NAME);
    channelRef.current = ch;
    ch.onmessage = (event) => {
      if (event.data && event.data.packages) {
        ignoreNextBroadcast.current = true;
        setState(event.data);
      }
    };
    return () => {
      ch.close();
      channelRef.current = null;
    };
  }, []);

  const toggleTempUnit = useCallback(() => {
    setState((s) => ({ ...s, tempUnit: s.tempUnit === 'C' ? 'F' : 'C' }));
  }, []);

  const setCurrency = useCallback((currency: PlatformState['currency']) => {
    setState((s) => ({ ...s, currency }));
  }, []);

  const setActiveStaffRole = useCallback(
    (role: StaffRole) => {
      setState((s) => ({ ...s, activeStaffRole: role }));
      notify(`Switched demo staff role to ${role}`);
    },
    [notify],
  );

  const toggleWishlist = useCallback(
    (pkgId: string) => {
      setState((s) => {
        const exists = s.wishlistIds.includes(pkgId);
        const pkg = s.packages.find((p) => p.id === pkgId);
        notify(exists ? `Removed ${pkg?.title ?? 'package'} from Wishlist` : `Saved ${pkg?.title ?? 'package'} to Wishlist`);
        return {
          ...s,
          wishlistIds: exists ? s.wishlistIds.filter((id) => id !== pkgId) : [...s.wishlistIds, pkgId],
        };
      });
    },
    [notify],
  );

  const toggleCompare = useCallback(
    (pkgId: string) => {
      setState((s) => {
        if (s.compareIds.includes(pkgId)) {
          return { ...s, compareIds: s.compareIds.filter((id) => id !== pkgId) };
        }
        if (s.compareIds.length >= 3) {
          notify('You can compare up to 3 packages side-by-side');
          return s;
        }
        notify('Added package to Compare matrix');
        return { ...s, compareIds: [...s.compareIds, pkgId] };
      });
    },
    [notify],
  );

  const recordSearch = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setState((s) => ({
      ...s,
      recentSearches: [clean, ...s.recentSearches.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 6),
    }));
  }, []);

  const recordDestView = useCallback((destId: string) => {
    setState((s) => ({
      ...s,
      recentlyViewedDestIds: [destId, ...s.recentlyViewedDestIds.filter((x) => x !== destId)].slice(0, 6),
    }));
  }, []);

  const createBooking = useCallback(
    (payload: CreateBookingPayload): BookingRecord => {
      const pkg = state.packages.find((p) => p.id === payload.packageId) ?? state.packages[0];
      const nextSeq = state.bookingSeq + 1;
      const ref = `WDR-2026-${nextSeq}`;
      const id = `bk-${Date.now()}`;
      const now = todayIso();

      const newBooking: BookingRecord = {
        id,
        reference: ref,
        customerId: state.activeCustomerId,
        customerName: payload.customerName,
        customerEmail: payload.customerEmail,
        packageId: pkg.id,
        packageTitle: pkg.title,
        destinationName: pkg.destinationName,
        image: pkg.image,
        departureDate: payload.departureDate,
        durationLabel: pkg.durationLabel,
        travelersCount: payload.travelersCount,
        roomType: payload.roomType,
        travellerNames: payload.travellerNames,
        addons: payload.addons,
        couponCode: payload.couponCode,
        baseSubtotal: payload.baseSubtotal,
        addonsTotal: payload.addonsTotal,
        discountAmount: payload.discountAmount,
        totalAmount: payload.totalAmount,
        paidAmount: payload.payNow ? payload.totalAmount : 0,
        status: payload.payNow ? 'Confirmed' : 'Awaiting Payment',
        paymentStatus: payload.payNow ? 'Paid (Demo)' : 'Unpaid',
        assignedStaff: 'Aarav Mehta',
        internalNotes: [`Booking created via checkout (${payload.payNow ? 'Simulated payment captured' : 'Awaiting payment'}).`],
        createdAt: now,
        updatedAt: now,
        isDemo: true,
      };

      const earnedPts = payload.payNow ? Math.round(payload.totalAmount * 0.5) : 0;

      setState((s) => ({
        ...s,
        bookingSeq: nextSeq,
        bookings: [newBooking, ...s.bookings],
        payments: [
          {
            id: `pay-${Date.now()}`,
            bookingId: id,
            bookingRef: ref,
            customerName: payload.customerName,
            amount: payload.totalAmount,
            method: payload.paymentMethod,
            status: payload.payNow ? 'Captured (Demo)' : 'Pending',
            date: now,
            isDemo: true,
          },
          ...s.payments,
        ],
        documents: payload.payNow
          ? [
              { id: `doc-inv-${Date.now()}`, bookingId: id, bookingRef: ref, type: 'Invoice', title: `Tax Invoice · ${ref}`, issuedAt: now, status: 'Ready (Demo)', isDemo: true },
              { id: `doc-vch-${Date.now() + 1}`, bookingId: id, bookingRef: ref, type: 'Travel Voucher', title: `Stay & Tour Voucher · ${pkg.destinationName}`, issuedAt: now, status: 'Ready (Demo)', isDemo: true },
              ...s.documents,
            ]
          : s.documents,
        coupons: payload.couponCode
          ? s.coupons.map((c) => (c.code === payload.couponCode ? { ...c, usageCount: c.usageCount + 1 } : c))
          : s.coupons,
        loyaltyTxs:
          earnedPts > 0
            ? [{ id: `ltx-${Date.now()}`, customerId: s.activeCustomerId, date: now, label: `Booked ${pkg.title}`, points: earnedPts, type: 'earned', isDemo: true }, ...s.loyaltyTxs]
            : s.loyaltyTxs,
        customers: s.customers.map((c) =>
          c.id === s.activeCustomerId && earnedPts > 0
            ? { ...c, loyaltyPoints: c.loyaltyPoints + earnedPts, totalSpent: c.totalSpent + payload.totalAmount }
            : c,
        ),
        notifications: [
          { id: `ntf-adm-${Date.now()}`, audience: 'admin', title: `New booking ${ref}`, message: `${payload.customerName} booked ${pkg.title} ($${payload.totalAmount.toLocaleString()}).`, time: 'Just now', read: false, link: '/admin/bookings' },
          { id: `ntf-cus-${Date.now() + 2}`, audience: 'customer', title: payload.payNow ? `Booking ${ref} confirmed` : `Booking ${ref} awaiting payment`, message: payload.payNow ? `Voucher & invoice are ready inside Travel Documents.` : `Complete payment to unlock your travel documents.`, time: 'Just now', read: false, link: '/account/bookings' },
          ...s.notifications,
        ],
        auditLogs: [
          { id: `aud-${Date.now()}`, actor: payload.customerName, role: 'Customer', action: payload.payNow ? 'Submitted booking & simulated payment' : 'Submitted booking (unpaid)', target: ref, timestamp: nowStamp() },
          ...s.auditLogs,
        ],
      }));
      notify(`Booking ${ref} created!`);
      return newBooking;
    },
    [state.activeCustomerId, state.bookingSeq, state.packages, notify],
  );

  const updateBookingStatus = useCallback(
    (bookingId: string, status: BookingStatus, note?: string) => {
      setState((s) => {
        const bk = s.bookings.find((b) => b.id === bookingId);
        if (!bk) return s;
        const shouldUnlockDocs = (status === 'Confirmed' || status === 'Completed') && !s.documents.some((d) => d.bookingId === bookingId && d.type === 'Travel Voucher');
        const newDocs = shouldUnlockDocs
          ? [
              { id: `doc-v-${Date.now()}`, bookingId, bookingRef: bk.reference, type: 'Travel Voucher' as const, title: `Voucher · ${bk.destinationName}`, issuedAt: todayIso(), status: 'Ready (Demo)' as const, isDemo: true },
              { id: `doc-i-${Date.now() + 1}`, bookingId, bookingRef: bk.reference, type: 'Invoice' as const, title: `Invoice · ${bk.reference}`, issuedAt: todayIso(), status: 'Ready (Demo)' as const, isDemo: true },
            ]
          : [];
        return {
          ...s,
          bookings: s.bookings.map((b) =>
            b.id === bookingId
              ? {
                  ...b,
                  status,
                  paymentStatus: status === 'Refunded' ? 'Refunded' : status === 'Refund Pending' ? 'Refund Pending' : status === 'Confirmed' ? 'Paid (Demo)' : b.paymentStatus,
                  internalNotes: note ? [note, ...b.internalNotes] : b.internalNotes,
                  updatedAt: todayIso(),
                }
              : b,
          ),
          documents: [...newDocs, ...s.documents],
          notifications: [
            { id: `ntf-${Date.now()}`, audience: 'customer', title: `Booking ${bk.reference}: ${status}`, message: shouldUnlockDocs ? 'Your voucher and invoice are now unlocked.' : `Status updated by ${s.activeStaffRole}.`, time: 'Just now', read: false, link: '/account/bookings' },
            ...s.notifications,
          ],
          auditLogs: [
            { id: `aud-${Date.now()}`, actor: s.activeStaffRole, role: s.activeStaffRole, action: `Updated status → ${status}`, target: bk.reference, timestamp: nowStamp() },
            ...s.auditLogs,
          ],
        };
      });
      notify(`Booking status updated to ${status}`);
    },
    [notify],
  );

  const assignBookingStaff = useCallback((bookingId: string, staffName: string) => {
    setState((s) => ({
      ...s,
      bookings: s.bookings.map((b) => (b.id === bookingId ? { ...b, assignedStaff: staffName, updatedAt: todayIso() } : b)),
    }));
    notify(`Assigned to ${staffName}`);
  }, [notify]);

  const addBookingNote = useCallback((bookingId: string, note: string) => {
    if (!note.trim()) return;
    setState((s) => ({
      ...s,
      bookings: s.bookings.map((b) =>
        b.id === bookingId ? { ...b, internalNotes: [`${todayIso()} · ${note.trim()}`, ...b.internalNotes] } : b,
      ),
    }));
    notify('Internal note saved');
  }, [notify]);

  const captureDemoPayment = useCallback(
    (bookingId: string) => {
      setState((s) => {
        const bk = s.bookings.find((b) => b.id === bookingId);
        if (!bk) return s;
        const hasInv = s.documents.some((d) => d.bookingId === bookingId && d.type === 'Invoice');
        return {
          ...s,
          bookings: s.bookings.map((b) =>
            b.id === bookingId
              ? { ...b, paidAmount: b.totalAmount, paymentStatus: 'Paid (Demo)', status: b.status === 'Awaiting Payment' || b.status === 'Pending' ? 'Confirmed' : b.status, updatedAt: todayIso() }
              : b,
          ),
          payments: s.payments.map((p) => (p.bookingId === bookingId ? { ...p, status: 'Captured (Demo)' } : p)),
          documents: hasInv
            ? s.documents
            : [
                { id: `doc-inv-${Date.now()}`, bookingId, bookingRef: bk.reference, type: 'Invoice', title: `Paid Invoice · ${bk.reference}`, issuedAt: todayIso(), status: 'Ready (Demo)', isDemo: true },
                { id: `doc-vch-${Date.now() + 1}`, bookingId, bookingRef: bk.reference, type: 'Travel Voucher', title: `Travel Voucher · ${bk.destinationName}`, issuedAt: todayIso(), status: 'Ready (Demo)', isDemo: true },
                ...s.documents,
              ],
          notifications: [
            { id: `ntf-${Date.now()}`, audience: 'customer', title: `Payment received · ${bk.reference}`, message: 'Your invoice & travel vouchers are now available to download.', time: 'Just now', read: false, link: '/account/documents' },
            ...s.notifications,
          ],
          auditLogs: [
            { id: `aud-${Date.now()}`, actor: s.activeStaffRole, role: s.activeStaffRole, action: `Captured simulated payment ($${bk.totalAmount.toLocaleString()})`, target: bk.reference, timestamp: nowStamp() },
            ...s.auditLogs,
          ],
        };
      });
      notify('Payment captured (Demo) & voucher unlocked');
    },
    [notify],
  );

  const requestBookingModification = useCallback((bookingId: string, note: string) => {
    setState((s) => {
      const bk = s.bookings.find((b) => b.id === bookingId);
      if (!bk) return s;
      return {
        ...s,
        bookings: s.bookings.map((b) => (b.id === bookingId ? { ...b, modificationRequest: note, status: 'Processing', updatedAt: todayIso() } : b)),
        notifications: [
          { id: `ntf-${Date.now()}`, audience: 'admin', title: `Modification request · ${bk.reference}`, message: note, time: 'Just now', read: false, link: '/admin/bookings' },
          ...s.notifications,
        ],
      };
    });
    notify('Modification request sent to Operations');
  }, [notify]);

  const requestBookingCancellation = useCallback((bookingId: string, reason: string) => {
    setState((s) => {
      const bk = s.bookings.find((b) => b.id === bookingId);
      if (!bk) return s;
      const refundNeeded = bk.paidAmount > 0;
      return {
        ...s,
        bookings: s.bookings.map((b) =>
          b.id === bookingId
            ? { ...b, cancellationReason: reason, status: refundNeeded ? 'Refund Pending' : 'Cancelled', paymentStatus: refundNeeded ? 'Refund Pending' : 'Unpaid', updatedAt: todayIso() }
            : b,
        ),
        refunds: refundNeeded
          ? [{ id: `ref-${Date.now()}`, bookingId, bookingRef: bk.reference, customerName: bk.customerName, amount: bk.paidAmount, reason, status: 'Requested', requestedAt: todayIso(), isDemo: true }, ...s.refunds]
          : s.refunds,
        notifications: [
          { id: `ntf-${Date.now()}`, audience: 'admin', title: `Cancellation requested · ${bk.reference}`, message: reason, time: 'Just now', read: false, link: '/admin/refunds' },
          ...s.notifications,
        ],
      };
    });
    notify('Cancellation request submitted for review');
  }, [notify]);

  const processRefund = useCallback((refundId: string, status: 'Approved' | 'Refunded' | 'Declined') => {
    setState((s) => {
      const ref = s.refunds.find((r) => r.id === refundId);
      if (!ref) return s;
      return {
        ...s,
        refunds: s.refunds.map((r) => (r.id === refundId ? { ...r, status } : r)),
        bookings: s.bookings.map((b) =>
          b.id === ref.bookingId
            ? { ...b, status: status === 'Refunded' ? 'Refunded' : status === 'Declined' ? 'Confirmed' : 'Refund Pending', paymentStatus: status === 'Refunded' ? 'Refunded' : b.paymentStatus, updatedAt: todayIso() }
            : b,
        ),
        payments: s.payments.map((p) => (p.bookingId === ref.bookingId && status === 'Refunded' ? { ...p, status: 'Refunded' } : p)),
        auditLogs: [
          { id: `aud-${Date.now()}`, actor: s.activeStaffRole, role: s.activeStaffRole, action: `Refund ${status} ($${ref.amount.toLocaleString()})`, target: ref.bookingRef, timestamp: nowStamp() },
          ...s.auditLogs,
        ],
      };
    });
    notify(`Refund marked as ${status}`);
  }, [notify]);

  const createLeadFromPlanner = useCallback(
    (lead: Omit<LeadRecord, 'id' | 'stage' | 'assignedTo' | 'followUpDate' | 'createdAt' | 'isDemo'>): LeadRecord => {
      const created: LeadRecord = {
        ...lead,
        id: `ld-${Date.now()}`,
        stage: 'New Lead',
        assignedTo: 'Sofia Laurent',
        followUpDate: todayIso(),
        createdAt: todayIso(),
        isDemo: true,
      };
      setState((s) => ({
        ...s,
        leads: [created, ...s.leads],
        notifications: [
          { id: `ntf-${Date.now()}`, audience: 'admin', title: `New ${lead.source} Lead`, message: `${lead.customerName} wants ${lead.destination} ($${lead.budget.toLocaleString()}).`, time: 'Just now', read: false, link: '/admin/leads' },
          ...s.notifications,
        ],
      }));
      notify('Custom trip request sent to our travel specialists!');
      return created;
    },
    [notify],
  );

  const updateLeadStage = useCallback((leadId: string, stage: LeadStage, note?: string) => {
    setState((s) => ({
      ...s,
      leads: s.leads.map((l) =>
        l.id === leadId
          ? {
              ...l,
              stage,
              notes: note ? `${note}\n${l.notes}` : l.notes,
              quotedAmount: stage === 'Quotation Sent' && !l.quotedAmount ? Math.round(l.budget * 0.94) : l.quotedAmount,
            }
          : l,
      ),
    }));
    notify(`Lead moved to ${stage}`);
  }, [notify]);

  const convertLeadToBooking = useCallback(
    (leadId: string): BookingRecord | null => {
      const lead = state.leads.find((l) => l.id === leadId);
      if (!lead) return null;
      const matchingPkg =
        state.packages.find((p) => p.destinationName.toLowerCase().includes(lead.destination.toLowerCase())) ??
        state.packages[0];
      const total = lead.quotedAmount ?? lead.budget;
      const created = createBooking({
        packageId: matchingPkg.id,
        departureDate: lead.travelDates,
        travelersCount: lead.travelers,
        roomType: 'Standard Double',
        travellerNames: [lead.customerName],
        customerName: lead.customerName,
        customerEmail: lead.customerEmail,
        addons: [],
        baseSubtotal: total,
        addonsTotal: 0,
        discountAmount: 0,
        totalAmount: total,
        paymentMethod: 'Bank Wire (Demo)',
        payNow: false,
      });
      updateLeadStage(leadId, 'Converted', `Converted to ${created.reference}`);
      return created;
    },
    [state.leads, state.packages, createBooking, updateLeadStage],
  );

  const saveCustomItinerary = useCallback(
    (itin: Omit<CustomItineraryRecord, 'id' | 'updatedAt' | 'shareToken'>): CustomItineraryRecord => {
      const record: CustomItineraryRecord = {
        ...itin,
        id: `cit-${Date.now()}`,
        updatedAt: todayIso(),
        shareToken: `wdr-${Math.random().toString(36).slice(2, 8)}`,
      };
      setState((s) => ({ ...s, customItineraries: [record, ...s.customItineraries] }));
      notify('Custom itinerary saved to My Trips!');
      return record;
    },
    [notify],
  );

  const requestItineraryQuote = useCallback(
    (itinId: string) => {
      const itin = state.customItineraries.find((x) => x.id === itinId);
      if (!itin) return;
      setState((s) => ({
        ...s,
        customItineraries: s.customItineraries.map((x) => (x.id === itinId ? { ...x, status: 'Quote Requested' } : x)),
      }));
      createLeadFromPlanner({
        customerName: 'Clara Horizon',
        customerEmail: 'clara@wandertravel.demo',
        source: 'Itinerary Quote',
        destination: itin.cities.join(' + '),
        travelDates: itin.startDate,
        travelers: itin.travelers,
        budget: itin.estimatedTotal,
        preferences: ['Custom Multi-City'],
        accommodation: 'Mixed Boutique',
        notes: `Requested quote for saved itinerary "${itin.title}" (${itin.days.length} days).`,
      });
    },
    [state.customItineraries, createLeadFromPlanner],
  );

  const savePackage = useCallback((pkg: PackageRecord) => {
    setState((s) => {
      const exists = s.packages.some((p) => p.id === pkg.id);
      return {
        ...s,
        packages: exists ? s.packages.map((p) => (p.id === pkg.id ? pkg : p)) : [pkg, ...s.packages],
        auditLogs: [
          { id: `aud-${Date.now()}`, actor: s.activeStaffRole, role: s.activeStaffRole, action: exists ? 'Edited package' : 'Created package', target: pkg.title, timestamp: nowStamp() },
          ...s.auditLogs,
        ],
      };
    });
    notify(`Package "${pkg.title}" saved`);
  }, [notify]);

  const duplicatePackage = useCallback((pkgId: string) => {
    setState((s) => {
      const orig = s.packages.find((p) => p.id === pkgId);
      if (!orig) return s;
      const copy: PackageRecord = {
        ...orig,
        id: `pkg-${Date.now()}`,
        slug: `${orig.slug}-copy-${Math.floor(Math.random() * 999)}`,
        title: `${orig.title} (Copy)`,
        published: false,
      };
      return { ...s, packages: [copy, ...s.packages] };
    });
    notify('Package duplicated as draft');
  }, [notify]);

  const togglePackagePublish = useCallback((pkgId: string) => {
    setState((s) => {
      const target = s.packages.find((p) => p.id === pkgId);
      if (!target) return s;
      const next = !target.published;
      notify(next ? `Published "${target.title}" to storefront` : `Unpublished "${target.title}"`);
      return {
        ...s,
        packages: s.packages.map((p) => (p.id === pkgId ? { ...p, published: next } : p)),
        auditLogs: [
          { id: `aud-${Date.now()}`, actor: s.activeStaffRole, role: s.activeStaffRole, action: next ? 'Published package' : 'Unpublished package', target: target.title, timestamp: nowStamp() },
          ...s.auditLogs,
        ],
      };
    });
  }, [notify]);

  const saveCoupon = useCallback((coupon: CouponRecord) => {
    setState((s) => {
      const exists = s.coupons.some((c) => c.id === coupon.id);
      return { ...s, coupons: exists ? s.coupons.map((c) => (c.id === coupon.id ? coupon : c)) : [coupon, ...s.coupons] };
    });
    notify(`Coupon ${coupon.code} saved`);
  }, [notify]);

  const toggleCouponActive = useCallback((couponId: string) => {
    setState((s) => ({
      ...s,
      coupons: s.coupons.map((c) => (c.id === couponId ? { ...c, active: !c.active } : c)),
    }));
  }, []);

  const submitReview = useCallback((r: Omit<ReviewRecord, 'id' | 'status' | 'createdAt' | 'isDemo'>) => {
    setState((s) => ({
      ...s,
      reviews: [{ ...r, id: `rev-${Date.now()}`, status: 'Pending', createdAt: todayIso(), isDemo: true }, ...s.reviews],
      notifications: [
        { id: `ntf-${Date.now()}`, audience: 'admin', title: 'New review awaiting moderation', message: `${r.authorName} rated ${r.packageTitle} ${r.rating}★.`, time: 'Just now', read: false, link: '/admin/reviews' },
        ...s.notifications,
      ],
    }));
    notify('Thank you! Review sent for moderation.');
  }, [notify]);

  const moderateReview = useCallback((reviewId: string, status: ReviewRecord['status']) => {
    setState((s) => ({
      ...s,
      reviews: s.reviews.map((r) => (r.id === reviewId ? { ...r, status } : r)),
    }));
    notify(`Review marked ${status}`);
  }, [notify]);

  const addTraveller = useCallback((t: Omit<TravellerProfile, 'id' | 'isDemo'>) => {
    setState((s) => ({ ...s, travellers: [...s.travellers, { ...t, id: `trv-${Date.now()}`, isDemo: true }] }));
    notify(`Saved traveller ${t.fullName}`);
  }, [notify]);

  const removeTraveller = useCallback((id: string) => {
    setState((s) => ({ ...s, travellers: s.travellers.filter((t) => t.id !== id) }));
    notify('Traveller removed');
  }, [notify]);

  const createTicket = useCallback((t: Omit<SupportTicket, 'id' | 'reference' | 'status' | 'createdAt' | 'isDemo'>) => {
    setState((s) => {
      const next = s.ticketSeq + 1;
      return {
        ...s,
        ticketSeq: next,
        tickets: [{ ...t, id: `tk-${Date.now()}`, reference: `SUP-${next}`, status: 'Open', createdAt: todayIso(), isDemo: true }, ...s.tickets],
      };
    });
    notify('Support ticket submitted');
  }, [notify]);

  const updateTicket = useCallback((id: string, status: SupportTicket['status'], reply?: string) => {
    setState((s) => ({
      ...s,
      tickets: s.tickets.map((t) => (t.id === id ? { ...t, status, reply: reply ?? t.reply } : t)),
    }));
    notify(`Ticket updated to ${status}`);
  }, [notify]);

  const markNotificationsRead = useCallback((audience: 'customer' | 'admin') => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) => (n.audience === audience || n.audience === 'both' ? { ...n, read: true } : n)),
    }));
  }, []);

  const toggleHotelStatus = useCallback((hotelId: string) => {
    setState((s) => ({
      ...s,
      hotels: s.hotels.map((h) => (h.id === hotelId ? { ...h, status: h.status === 'Active' ? 'Paused' : 'Active' } : h)),
    }));
  }, []);

  const toggleTransportStatus = useCallback((transportId: string) => {
    setState((s) => ({
      ...s,
      transports: s.transports.map((t) =>
        t.id === transportId ? { ...t, status: t.status === 'Active' ? 'Maintenance' : 'Active' } : t,
      ),
    }));
    notify('Transport status updated');
  }, [notify]);

  const toggleVendorVerified = useCallback((vendorId: string) => {
    setState((s) => ({
      ...s,
      vendors: s.vendors.map((v) => (v.id === vendorId ? { ...v, verified: !v.verified } : v)),
    }));
    notify('Vendor verification status updated');
  }, [notify]);

  const cycleCampaignStatus = useCallback((campaignId: string) => {
    setState((s) => ({
      ...s,
      campaigns: s.campaigns.map((c) => {
        if (c.id !== campaignId) return c;
        const next = c.status === 'Active' ? 'Scheduled' : c.status === 'Scheduled' ? 'Draft' : 'Active';
        return { ...c, status: next };
      }),
    }));
    notify('Campaign status updated');
  }, [notify]);

  const toggleGuidePublished = useCallback((guideId: string) => {
    setState((s) => ({
      ...s,
      guides: s.guides.map((g) => (g.id === guideId ? { ...g, published: !g.published } : g)),
    }));
    notify('Guide visibility updated');
  }, [notify]);

  const updateStaffRole = useCallback((staffId: string, newRole: StaffRole) => {
    setState((s) => ({
      ...s,
      staff: s.staff.map((st) => (st.id === staffId ? { ...st, role: newRole } : st)),
    }));
    notify(`Staff role updated to ${newRole}`);
  }, [notify]);

  const updateCustomerProfile = useCallback(
    (patch: { name: string; email: string; phone: string; city: string }) => {
      setState((s) => ({
        ...s,
        customers: s.customers.map((c) => (c.id === s.activeCustomerId ? { ...c, ...patch } : c)),
      }));
      notify('Profile updated');
    },
    [notify],
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_PLATFORM_STATE);
    notify('All demo data reset to defaults');
  }, [notify]);

  return (
    <WanderContext.Provider
      value={{
        state,
        toast,
        notify,
        toggleTempUnit,
        setCurrency,
        setActiveStaffRole,
        toggleWishlist,
        toggleCompare,
        recordSearch,
        recordDestView,
        createBooking,
        updateBookingStatus,
        assignBookingStaff,
        addBookingNote,
        captureDemoPayment,
        requestBookingModification,
        requestBookingCancellation,
        processRefund,
        createLeadFromPlanner,
        updateLeadStage,
        convertLeadToBooking,
        saveCustomItinerary,
        requestItineraryQuote,
        savePackage,
        duplicatePackage,
        togglePackagePublish,
        saveCoupon,
        toggleCouponActive,
        submitReview,
        moderateReview,
        addTraveller,
        removeTraveller,
        createTicket,
        updateTicket,
        markNotificationsRead,
        toggleHotelStatus,
        toggleTransportStatus,
        toggleVendorVerified,
        cycleCampaignStatus,
        toggleGuidePublished,
        updateStaffRole,
        updateCustomerProfile,
        resetDemoData,
      }}
    >
      {children}
    </WanderContext.Provider>
  );
};

export function useWander() {
  const ctx = useContext(WanderContext);
  if (!ctx) throw new Error('useWander must be used inside WanderProvider');
  return ctx;
}

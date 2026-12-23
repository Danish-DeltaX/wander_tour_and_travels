import React, { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Tag } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { formatMoney, validateCouponCode } from '../services/platformServices';
import { BookingAddon, BookingRecord } from '../types/platform';

const ADDON_OPTIONS: BookingAddon[] = [
  { id: 'transfer', label: 'Private Airport Transfer', pricePerGuest: 85 },
  { id: 'insurance', label: 'Comprehensive Travel Insurance', pricePerGuest: 64 },
  { id: 'dinner', label: 'Private Sunset Tasting Dinner', pricePerGuest: 120 },
];

const ROOM_SURCHARGE: Record<BookingRecord['roomType'], number> = {
  'Standard Double': 0,
  'Deluxe Sea View': 180,
  'Suite Upgrade': 340,
  'Family Villa': 260,
};

export const BookingCheckoutPage: React.FC = () => {
  const { packageId } = useParams();
  const [params] = useSearchParams();
  const { state, createBooking } = useWander();
  const pkg = state.packages.find((p) => p.id === packageId) ?? state.packages[0];

  const [departureDate, setDepartureDate] = useState(params.get('date') || pkg.departureDates[0] || '12 Sep 2026');
  const [travelers, setTravelers] = useState(Number(params.get('guests')) || 2);
  const [roomType, setRoomType] = useState<BookingRecord['roomType']>('Standard Double');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['transfer']);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number; message: string } | null>(null);
  const [customerName, setCustomerName] = useState(state.travellers[0]?.fullName ?? 'Clara Horizon');
  const [customerEmail, setCustomerEmail] = useState(state.travellers[0]?.email ?? 'clara@wandertravel.demo');
  const [paymentMethod, setPaymentMethod] = useState<'Card (Simulated)' | 'UPI (Simulated)' | 'Bank Wire (Demo)'>('Card (Simulated)');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  const addonsChosen = ADDON_OPTIONS.filter((a) => selectedAddons.includes(a.id));
  const baseSubtotal = (pkg.price + ROOM_SURCHARGE[roomType]) * travelers;
  const addonsTotal = addonsChosen.reduce((s, a) => s + a.pricePerGuest * travelers, 0);
  const discountAmount = appliedCoupon?.discount ?? 0;
  const totalAmount = Math.max(0, baseSubtotal + addonsTotal - discountAmount);

  const handleApplyCoupon = () => {
    const res = validateCouponCode(couponInput, baseSubtotal, state.coupons);
    setAppliedCoupon(res.valid ? { code: res.coupon!.code, discount: res.discount, message: res.message } : { code: '', discount: 0, message: res.message });
  };

  const handleConfirm = (payNow: boolean) => {
    const booking = createBooking({
      packageId: pkg.id,
      departureDate,
      travelersCount: travelers,
      roomType,
      travellerNames: state.travellers.slice(0, travelers).map((t) => t.fullName),
      customerName,
      customerEmail,
      addons: addonsChosen,
      couponCode: appliedCoupon?.code || undefined,
      baseSubtotal,
      addonsTotal,
      discountAmount,
      totalAmount,
      paymentMethod,
      payNow,
    });
    setConfirmed(booking);
  };

  if (confirmed) {
    return (
      <div className="page-wrap" style={{ maxWidth: 700 }}>
        <div className="saas-card saas-card-pad" style={{ textAlign: 'center', padding: '52px 28px' }}>
          <CheckCircle2 size={54} color="#1a6d41" style={{ margin: '0 auto' }} />
          <span className="demo-pill" style={{ marginTop: 14 }}>Simulated Demo Booking</span>
          <h1 className="font-display" style={{ fontSize: 32, marginTop: 10 }}>
            {confirmed.status === 'Confirmed' ? 'Booking Confirmed!' : 'Booking Saved (Awaiting Payment)'}
          </h1>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#1b3f6b', marginTop: 8 }}>{confirmed.reference}</div>
          <p style={{ fontSize: 14, color: '#536174', marginTop: 10 }}>
            <strong>{confirmed.packageTitle}</strong> · {confirmed.departureDate} · {confirmed.travelersCount} Guests · {formatMoney(confirmed.totalAmount, state.currency)}
          </p>
          <p style={{ fontSize: 12.5, color: '#6b7788', marginTop: 8 }}>
            Sync complete: this booking is now visible in both <strong>Customer Bookings</strong> and the <strong>Admin Operations Console</strong>.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
            <Link to="/account/bookings" className="btn-primary">Open My Bookings</Link>
            <Link to="/account/documents" className="btn-secondary">View Documents</Link>
            <Link to="/admin/bookings" className="btn-secondary">Inspect in Admin</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap">
      <span className="demo-pill" style={{ marginBottom: 8 }}>Simulated Checkout — No Real Charge</span>
      <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.35rem)', marginBottom: 20 }}>
        Complete Your Booking
      </h1>

      <div className="detail-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Package & Dates */}
          <div className="saas-card saas-card-pad" style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <img src={pkg.image} alt={pkg.title} style={{ width: 112, height: 84, borderRadius: 14, objectFit: 'cover' }} />
            <div style={{ flex: 1 }}>
              <h2 className="font-display" style={{ fontSize: 21 }}>{pkg.title}</h2>
              <div style={{ fontSize: 13, color: '#617082' }}>{pkg.destinationName}, {pkg.country} · {pkg.durationLabel}</div>
            </div>
          </div>

          <div className="saas-card saas-card-pad">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>1. Dates, Room & Travellers</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>DEPARTURE</label>
                <select className="saas-select" value={departureDate} onChange={(e) => setDepartureDate(e.target.value)}>
                  {pkg.departureDates.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>ROOM TYPE</label>
                <select className="saas-select" value={roomType} onChange={(e) => setRoomType(e.target.value as BookingRecord['roomType'])}>
                  {Object.entries(ROOM_SURCHARGE).map(([rt, add]) => (
                    <option key={rt} value={rt}>{rt} {add > 0 ? `(+${formatMoney(add, state.currency)}/guest)` : ''}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>TRAVELLERS</label>
                <input type="number" min={1} max={10} className="saas-input" value={travelers} onChange={(e) => setTravelers(Math.max(1, Number(e.target.value)))} />
              </div>
            </div>

            <div className="catalog-grid-2" style={{ marginTop: 14 }}>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>LEAD TRAVELLER (PRE-FILLED)</label>
                <input className="saas-input" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>EMAIL</label>
                <input className="saas-input" type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="saas-card saas-card-pad">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>2. Optional Add-Ons</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {ADDON_OPTIONS.map((a) => {
                const checked = selectedAddons.includes(a.id);
                return (
                  <label
                    key={a.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '11px 14px',
                      borderRadius: 12,
                      background: checked ? '#e8f1fa' : '#fff',
                      border: checked ? '1.5px solid #1b3f6b' : '1px solid rgba(26,42,63,0.1)',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 13.5, fontWeight: 600 }}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => setSelectedAddons((prev) => (checked ? prev.filter((x) => x !== a.id) : [...prev, a.id]))}
                      />
                      {a.label}
                    </span>
                    <strong style={{ color: '#1b3f6b' }}>+{formatMoney(a.pricePerGuest, state.currency)}/guest</strong>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="saas-card saas-card-pad">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>3. Payment Method (Simulated)</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(['Card (Simulated)', 'UPI (Simulated)', 'Bank Wire (Demo)'] as const).map((m) => (
                <button key={m} type="button" onClick={() => setPaymentMethod(m)} className={paymentMethod === m ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}>
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Price Summary */}
        <aside className="saas-card saas-card-pad" style={{ position: 'sticky', top: 76 }}>
          <h3 className="font-display" style={{ fontSize: 22, marginBottom: 14 }}>Booking Summary</h3>
          <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            <input className="saas-input" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="Coupon (WANDER18)" />
            <button type="button" onClick={handleApplyCoupon} className="btn-secondary btn-sm">
              <Tag size={13} /> Apply
            </button>
          </div>
          {appliedCoupon && (
            <div style={{ fontSize: 12, fontWeight: 700, color: appliedCoupon.discount > 0 ? '#1a6d41' : '#a12f2f', marginBottom: 12 }}>
              {appliedCoupon.message}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5, color: '#455569' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Base + Room ({travelers} guests)</span><strong>{formatMoney(baseSubtotal, state.currency)}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Add-ons</span><strong>{formatMoney(addonsTotal, state.currency)}</strong></div>
            {discountAmount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#1a6d41' }}><span>Coupon ({appliedCoupon?.code})</span><strong>−{formatMoney(discountAmount, state.currency)}</strong></div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, color: '#19293e', paddingTop: 12, borderTop: '1px solid rgba(26,42,63,0.1)' }}>
              <strong>Total</strong>
              <strong style={{ color: '#1b3f6b' }}>{formatMoney(totalAmount, state.currency)}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 18 }}>
            <button type="button" onClick={() => handleConfirm(true)} className="btn-primary" style={{ width: '100%' }}>
              Pay Now (Demo) & Confirm
            </button>
            <button type="button" onClick={() => handleConfirm(false)} className="btn-secondary" style={{ width: '100%' }}>
              Hold Booking (Pay Later)
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 11.5, color: '#6b7788', marginTop: 12 }}>
            <ShieldCheck size={14} color="#1a6d41" /> No real payment is processed in Demo Mode
          </div>
        </aside>
      </div>
    </div>
  );
};

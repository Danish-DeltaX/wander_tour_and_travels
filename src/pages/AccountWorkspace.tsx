import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Award,
  Bell,
  Calendar,
  Compass,
  CreditCard,
  Download,
  FileText,
  GitCompareArrows,
  Headphones,
  Heart,
  LayoutDashboard,
  Map,
  Phone,
  Plus,
  Settings,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { StatusBadge } from '../components/StatusBadge';
import { downloadDemoDocument, formatMoney } from '../services/platformServices';

const ACCOUNT_GROUPS = [
  {
    heading: 'Journeys',
    items: [
      { key: 'overview', label: 'Overview', icon: LayoutDashboard },
      { key: 'trips', label: 'My Trips', icon: Compass },
      { key: 'bookings', label: 'My Bookings', icon: FileText },
      { key: 'calendar', label: 'Travel Calendar', icon: Calendar },
      { key: 'planner', label: 'Saved Itineraries', icon: Map },
    ],
  },
  {
    heading: 'Saved & Docs',
    items: [
      { key: 'wishlist', label: 'Wishlist', icon: Heart },
      { key: 'compare', label: 'Compare', icon: GitCompareArrows },
      { key: 'documents', label: 'Documents', icon: Download },
      { key: 'payments', label: 'Payments', icon: CreditCard },
    ],
  },
  {
    heading: 'Account',
    items: [
      { key: 'travellers', label: 'Travellers', icon: Users },
      { key: 'loyalty', label: 'Rewards', icon: Award },
      { key: 'notifications', label: 'Alerts', icon: Bell },
      { key: 'support', label: 'Support', icon: Headphones },
      { key: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

export const AccountWorkspace: React.FC = () => {
  const { section = 'overview' } = useParams();
  const navigate = useNavigate();
  const {
    state,
    toggleWishlist,
    toggleTempUnit,
    setCurrency,
    requestBookingModification,
    requestBookingCancellation,
    addTraveller,
    removeTraveller,
    createTicket,
    markNotificationsRead,
    requestItineraryQuote,
    updateCustomerProfile,
  } = useWander();

  const [companionId, setCompanionId] = useState<string | null>(null);
  const [newTrv, setNewTrv] = useState({ fullName: '', relation: 'Family', email: '', phone: '', passportNumber: '', dateOfBirth: '1995-01-01', mealPref: 'Standard' as const });
  const [ticketForm, setTicketForm] = useState({ subject: '', category: 'Booking' as const, priority: 'Medium' as const, message: '' });

  const customer = state.customers.find((c) => c.id === state.activeCustomerId) ?? state.customers[0];
  const [profileDraft, setProfileDraft] = useState({ name: customer.name, email: customer.email, phone: customer.phone, city: customer.city });
  const [notifPrefs, setNotifPrefs] = useState({ emailUpdates: true, tripReminders: true, offers: false });
  const myBookings = state.bookings.filter((b) => b.customerId === customer.id || b.customerEmail === customer.email);
  const myNotifs = state.notifications.filter((n) => n.audience === 'customer' || n.audience === 'both');
  const unreadCount = myNotifs.filter((n) => !n.read).length;
  const companionBooking = myBookings.find((b) => b.id === companionId);

  return (
    <div className="workspace-shell">
      <aside className="workspace-sidebar">
        <div style={{ padding: '4px 10px 14px', width: '100%' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: '#6b7788' }}>Customer Hub</div>
          <div style={{ fontWeight: 800, fontSize: 16, color: '#19293e', marginTop: 2 }}>{customer.name}</div>
          <div style={{ fontSize: 11.5, color: '#1b3f6b', fontWeight: 600 }}>{customer.tier} · {customer.loyaltyPoints.toLocaleString()} pts</div>
        </div>
        {ACCOUNT_GROUPS.map((grp) => (
          <div key={grp.heading} style={{ width: '100%', marginTop: 8 }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#7c8795', padding: '6px 12px 4px' }}>
              {grp.heading}
            </div>
            {grp.items.map((item) => {
              const active = section === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setCompanionId(null);
                    if (item.key === 'compare') navigate('/compare');
                    else navigate(`/account/${item.key}`);
                  }}
                  className={`workspace-nav-btn ${active ? 'active' : ''}`}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                    <item.icon size={15} /> {item.label}
                  </span>
                  {item.key === 'notifications' && unreadCount > 0 && (
                    <span style={{ padding: '1px 6px', borderRadius: 99, background: active ? '#f5b93b' : '#1b3f6b', color: active ? '#1a2a3f' : '#fff', fontSize: 10, fontWeight: 800 }}>
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </aside>

      <main className="workspace-main">
        {/* OVERVIEW */}
        {section === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="page-hero-banner" style={{ minHeight: 158, marginBottom: 0 }}>
              <img src="/images/inspiration.jpg" alt="Sunlit terrace" className="banner-bg" />
              <div style={{ color: '#fff' }}>
                <h1 className="font-display" style={{ fontSize: 32, lineHeight: 1.08 }}>Welcome back, {customer.name.split(' ')[0]}</h1>
                <p style={{ fontSize: 14, opacity: 0.92, marginTop: 4 }}>Manage upcoming journeys, vouchers, saved travellers, and rewards.</p>
              </div>
              <Link to="/planner" className="btn-secondary">Plan a New Trip</Link>
            </div>
            <div className="kpi-grid">
              <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788', fontWeight: 600 }}>My Bookings</div><div style={{ fontSize: 28, fontWeight: 800, color: '#1b3f6b', marginTop: 4 }}>{myBookings.length}</div></div>
              <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788', fontWeight: 600 }}>Loyalty Points</div><div style={{ fontSize: 28, fontWeight: 800, color: '#1b3f6b', marginTop: 4 }}>{customer.loyaltyPoints.toLocaleString()}</div></div>
              <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788', fontWeight: 600 }}>Saved Packages</div><div style={{ fontSize: 28, fontWeight: 800, color: '#1b3f6b', marginTop: 4 }}>{state.wishlistIds.length}</div></div>
              <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788', fontWeight: 600 }}>Travel Documents</div><div style={{ fontSize: 28, fontWeight: 800, color: '#1b3f6b', marginTop: 4 }}>{state.documents.length}</div></div>
            </div>
            <div className="catalog-grid-2">
              <div className="saas-card saas-card-pad">
                <h2 className="font-display" style={{ fontSize: 20, marginBottom: 10 }}>Upcoming Bookings</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {myBookings.slice(0, 3).map((b) => (
                    <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 12, background: '#f6f2e9', gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13.5 }}>{b.packageTitle}</div>
                        <div style={{ fontSize: 12, color: '#6b7788' }}>{b.reference} · {b.departureDate}</div>
                      </div>
                      <StatusBadge status={b.status} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="saas-card saas-card-pad">
                <h2 className="font-display" style={{ fontSize: 20, marginBottom: 10 }}>Recently Viewed</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {state.recentlyViewedDestIds.slice(0, 3).map((id) => {
                    const d = state.destinations.find((x) => x.id === id);
                    if (!d) return null;
                    return (
                      <Link key={d.id} to={`/destinations/${d.slug}`} style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
                        <img src={d.cardImage} alt={d.name} style={{ width: 52, height: 40, borderRadius: 8, objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 13.5 }}>{d.name}</div>
                          <div style={{ fontSize: 11.5, color: '#6b7788' }}>{d.country} · {d.bestTime}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MY TRIPS + TRIP EXPERIENCE COMPANION */}
        {section === 'trips' && (
          companionBooking ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <button type="button" onClick={() => setCompanionId(null)} className="btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                ← Back to My Trips
              </button>
              <div className="saas-card" style={{ overflow: 'hidden', borderRadius: 24 }}>
                <div style={{ position: 'relative', height: 220 }}>
                  <img src={companionBooking.image} alt={companionBooking.packageTitle} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(16,34,58,0.18), rgba(16,34,58,0.78))' }} />
                  <div style={{ position: 'absolute', left: 24, bottom: 20, color: '#fff' }}>
                    <StatusBadge status={companionBooking.status} />
                    <h1 className="font-display" style={{ fontSize: 30, marginTop: 6 }}>{companionBooking.packageTitle}</h1>
                    <div style={{ fontSize: 13.5, opacity: 0.92 }}>{companionBooking.reference} · {companionBooking.departureDate} · {companionBooking.roomType}</div>
                  </div>
                </div>
              </div>
              <div className="catalog-grid-3">
                <div className="saas-card saas-card-pad">
                  <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>Stay & Transport</h3>
                  <p style={{ fontSize: 13, color: '#455569' }}>Room: <strong>{companionBooking.roomType}</strong></p>
                  <p style={{ fontSize: 13, color: '#455569', marginTop: 6 }}>Travellers: {companionBooking.travellerNames.join(', ')}</p>
                </div>
                <div className="saas-card saas-card-pad">
                  <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>Concierge & Emergency</h3>
                  <div style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}><Phone size={14} color="#1b3f6b" /> 24/7 Desk: +1 (800) 555-WDR</div>
                  <p style={{ fontSize: 12, color: '#6b7788', marginTop: 6 }}>Assigned Host: {companionBooking.assignedStaff}</p>
                </div>
                <div className="saas-card saas-card-pad">
                  <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>Reminders</h3>
                  <ul style={{ paddingLeft: 16, fontSize: 12.5, color: '#455569', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <li>Verify passport validity (6+ months)</li>
                    <li>Confirm airport transfer time 48h prior</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <h1 className="font-display" style={{ fontSize: 30, marginBottom: 6 }}>My Trips</h1>
              <p style={{ fontSize: 14, color: '#617082', marginBottom: 18 }}>Open your Trip Experience Companion for any booking, or manage saved custom itineraries.</p>
              <div className="catalog-grid-2">
                {myBookings.map((b) => (
                  <div key={b.id} className="saas-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <img src={b.image} alt={b.packageTitle} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
                    <div style={{ padding: 18 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: 12, color: '#6b7788' }}>{b.reference}</strong>
                        <StatusBadge status={b.status} />
                      </div>
                      <h3 className="font-display" style={{ fontSize: 20, marginTop: 6 }}>{b.packageTitle}</h3>
                      <div style={{ fontSize: 12.5, color: '#617082', marginTop: 4 }}>{b.departureDate} · {b.durationLabel} · {b.travelersCount} Guests</div>
                      <button type="button" onClick={() => setCompanionId(b.id)} className="btn-primary btn-sm" style={{ marginTop: 14 }}>
                        Open Trip Companion
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}

        {/* MY BOOKINGS */}
        {section === 'bookings' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>My Bookings</h1>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>Reference</th><th>Package</th><th>Departure</th><th>Total</th><th>Payment</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {myBookings.map((b) => (
                    <tr key={b.id}>
                      <td><strong>{b.reference}</strong></td>
                      <td>{b.packageTitle}</td>
                      <td>{b.departureDate}</td>
                      <td><strong>{formatMoney(b.totalAmount, state.currency)}</strong></td>
                      <td><StatusBadge status={b.paymentStatus} /></td>
                      <td><StatusBadge status={b.status} /></td>
                      <td>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn-secondary btn-sm"
                            onClick={() => requestBookingModification(b.id, 'Customer requested room or date adjustment via portal.')}
                          >
                            Modify
                          </button>
                          {b.status !== 'Cancelled' && b.status !== 'Refunded' && b.status !== 'Refund Pending' && (
                            <button
                              type="button"
                              className="btn-secondary btn-sm"
                              style={{ color: '#a12f2f' }}
                              onClick={() => requestBookingCancellation(b.id, 'Customer requested cancellation from My Bookings.')}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TRAVEL CALENDAR */}
        {section === 'calendar' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 6 }}>Travel Calendar</h1>
            <p style={{ fontSize: 14, color: '#617082', marginBottom: 18 }}>Departures, milestones, and saved planner timelines.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {myBookings.map((b) => (
                <div key={b.id} className="saas-card saas-card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ padding: '10px 14px', borderRadius: 14, background: '#e3eef8', color: '#1b3f6b', fontWeight: 800, fontSize: 12.5 }}>
                      {b.departureDate}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{b.packageTitle}</div>
                      <div style={{ fontSize: 12.5, color: '#6b7788' }}>{b.reference} · {b.durationLabel} · Pre-trip briefing 48h prior</div>
                    </div>
                  </div>
                  <StatusBadge status={b.status} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TRAVEL PLANNER (SAVED CUSTOM ITINERARIES) */}
        {section === 'planner' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
              <h1 className="font-display" style={{ fontSize: 30 }}>Saved Custom Itineraries</h1>
              <div style={{ display: 'flex', gap: 8 }}>
                <Link to="/planner" className="btn-secondary btn-sm">10-Step Planner</Link>
                <Link to="/itinerary-builder" className="btn-primary btn-sm"><Plus size={14} /> New Itinerary</Link>
              </div>
            </div>
            <div className="catalog-grid-2">
              {state.customItineraries.map((it) => (
                <div key={it.id} className="saas-card saas-card-pad">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <StatusBadge status={it.status} />
                    <span style={{ fontSize: 12, color: '#6b7788' }}>{it.startDate}</span>
                  </div>
                  <h3 className="font-display" style={{ fontSize: 21, marginTop: 8 }}>{it.title}</h3>
                  <div style={{ fontSize: 13, color: '#617082', marginTop: 4 }}>{it.cities.join(' → ')} · {it.days.length} days · {it.travelers} guests</div>
                  <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 17, color: '#1b3f6b' }}>Est. {formatMoney(it.estimatedTotal, state.currency)}</strong>
                    {it.status !== 'Quote Requested' && (
                      <button type="button" onClick={() => requestItineraryQuote(it.id)} className="btn-primary btn-sm">
                        Request Quote
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WISHLIST */}
        {section === 'wishlist' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 18 }}>Wishlist</h1>
            <div className="catalog-grid-3">
              {state.packages.filter((p) => state.wishlistIds.includes(p.id)).map((p) => (
                <div key={p.id} className="saas-card" style={{ overflow: 'hidden' }}>
                  <img src={p.image} alt={p.title} style={{ width: '100%', height: 150, objectFit: 'cover' }} />
                  <div style={{ padding: 14 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{p.title}</div>
                    <div style={{ fontSize: 12.5, color: '#6b7788', marginTop: 2 }}>{formatMoney(p.price, state.currency)} · {p.durationLabel}</div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                      <Link to={`/packages/${p.slug}`} className="btn-primary btn-sm" style={{ flex: 1 }}>View</Link>
                      <button type="button" onClick={() => toggleWishlist(p.id)} className="btn-secondary btn-sm"><Trash2 size={13} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MY TRAVELLERS */}
        {section === 'travellers' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>My Travellers</h1>
            <div className="catalog-grid-2" style={{ marginBottom: 20 }}>
              {state.travellers.map((t) => (
                <div key={t.id} className="saas-card saas-card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{t.fullName} <span className="status-badge badge-blue" style={{ marginLeft: 6 }}>{t.relation}</span></div>
                    <div style={{ fontSize: 12.5, color: '#617082', marginTop: 4 }}>{t.email} · {t.phone}</div>
                    <div style={{ fontSize: 12, color: '#6b7788', marginTop: 3 }}>Passport: {t.passportNumber} · Meal: {t.mealPref}</div>
                  </div>
                  {state.travellers.length > 1 && (
                    <button type="button" onClick={() => removeTraveller(t.id)} className="btn-secondary btn-sm"><Trash2 size={13} /></button>
                  )}
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTrv.fullName.trim()) return;
                addTraveller(newTrv);
                setNewTrv({ fullName: '', relation: 'Family', email: '', phone: '', passportNumber: '', dateOfBirth: '1995-01-01', mealPref: 'Standard' });
              }}
              className="saas-card saas-card-pad"
            >
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}><UserPlus size={16} /> Add Saved Traveller</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                <input className="saas-input" placeholder="Full Name" value={newTrv.fullName} onChange={(e) => setNewTrv({ ...newTrv, fullName: e.target.value })} />
                <input className="saas-input" placeholder="Relation" value={newTrv.relation} onChange={(e) => setNewTrv({ ...newTrv, relation: e.target.value })} />
                <input className="saas-input" placeholder="Email" value={newTrv.email} onChange={(e) => setNewTrv({ ...newTrv, email: e.target.value })} />
                <input className="saas-input" placeholder="Passport Number" value={newTrv.passportNumber} onChange={(e) => setNewTrv({ ...newTrv, passportNumber: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary btn-sm" style={{ marginTop: 12 }}>Save Profile</button>
            </form>
          </div>
        )}

        {/* TRAVEL DOCUMENTS */}
        {section === 'documents' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 6 }}>Travel Documents</h1>
            <p style={{ fontSize: 14, color: '#617082', marginBottom: 18 }}>Invoices and vouchers unlock automatically once payment is confirmed.</p>
            <div className="catalog-grid-2">
              {state.documents.map((doc) => (
                <div key={doc.id} className="saas-card saas-card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <div>
                    <StatusBadge status={doc.type} />
                    <div style={{ fontWeight: 700, fontSize: 14.5, marginTop: 6 }}>{doc.title}</div>
                    <div style={{ fontSize: 12, color: '#6b7788' }}>Issued {doc.issuedAt} · {doc.status}</div>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={() => downloadDemoDocument(doc.title, doc.bookingRef, { Document: doc.type, Reference: doc.bookingRef, Issued: doc.issuedAt, Traveller: customer.name, Status: doc.status })}
                  >
                    <Download size={13} /> Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAYMENTS & INVOICES */}
        {section === 'payments' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Payments & Invoices</h1>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Booking Ref</th><th>Date</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  {state.payments.map((p) => (
                    <tr key={p.id}>
                      <td><strong>{p.bookingRef}</strong></td>
                      <td>{p.date}</td>
                      <td>{p.method}</td>
                      <td><strong>{formatMoney(p.amount, state.currency)}</strong></td>
                      <td><StatusBadge status={p.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* NOTIFICATIONS */}
        {section === 'notifications' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h1 className="font-display" style={{ fontSize: 30 }}>Notifications</h1>
              <button type="button" onClick={() => markNotificationsRead('customer')} className="btn-secondary btn-sm">Mark all read</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {myNotifs.map((n) => (
                <div key={n.id} className="saas-card saas-card-pad" style={{ borderLeft: n.read ? undefined : '4px solid #1b3f6b' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>{n.title}</strong>
                    <span style={{ fontSize: 11.5, color: '#6b7788' }}>{n.time}</span>
                  </div>
                  <p style={{ fontSize: 13.5, color: '#536174', marginTop: 4 }}>{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUPPORT CENTRE */}
        {section === 'support' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 16 }}>Support Centre</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!ticketForm.subject.trim()) return;
                createTicket({ customerName: customer.name, ...ticketForm });
                setTicketForm({ subject: '', category: 'Booking', priority: 'Medium', message: '' });
              }}
              className="saas-card saas-card-pad"
              style={{ marginBottom: 20, display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <div style={{ fontWeight: 700, fontSize: 15 }}>Open a Support Request</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px', gap: 10 }}>
                <input className="saas-input" placeholder="Subject" value={ticketForm.subject} onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })} />
                <select className="saas-select" value={ticketForm.category} onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value as typeof ticketForm.category })}>
                  <option>Booking</option><option>Payment</option><option>Itinerary</option><option>Visa</option><option>General</option>
                </select>
              </div>
              <textarea className="saas-textarea" rows={2} placeholder="How can our concierge help?" value={ticketForm.message} onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })} />
              <button type="submit" className="btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>Submit Ticket</button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {state.tickets.map((t) => (
                <div key={t.id} className="saas-card saas-card-pad">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>{t.reference} · {t.subject}</strong>
                    <StatusBadge status={t.status} />
                  </div>
                  <p style={{ fontSize: 13.5, color: '#536174', marginTop: 6 }}>{t.message}</p>
                  {t.reply && <div style={{ marginTop: 8, padding: 10, borderRadius: 10, background: '#e8f1fa', fontSize: 13 }}><strong>Concierge Reply:</strong> {t.reply}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LOYALTY & REWARDS */}
        {section === 'loyalty' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Loyalty & Rewards</h1>
            <div className="saas-card saas-card-pad" style={{ background: '#1b3f6b', color: '#fff', marginBottom: 18 }}>
              <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600 }}>CURRENT BALANCE · {customer.tier.toUpperCase()}</div>
              <div className="font-display" style={{ fontSize: 40, marginTop: 4 }}>{customer.loyaltyPoints.toLocaleString()} pts</div>
              <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>Earn 1 point per $2 spent on confirmed departures.</div>
            </div>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Date</th><th>Activity</th><th>Points</th></tr></thead>
                <tbody>
                  {state.loyaltyTxs.map((tx) => (
                    <tr key={tx.id}>
                      <td>{tx.date}</td>
                      <td>{tx.label}</td>
                      <td><strong style={{ color: tx.points > 0 ? '#1a6d41' : '#a12f2f' }}>{tx.points > 0 ? `+${tx.points}` : tx.points}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {section === 'settings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 680 }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateCustomerProfile(profileDraft);
              }}
              className="saas-card saas-card-pad"
            >
              <h1 className="font-display" style={{ fontSize: 28, marginBottom: 14 }}>Profile Settings</h1>
              <div className="catalog-grid-2">
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>FULL NAME</label>
                  <input className="saas-input" value={profileDraft.name} onChange={(e) => setProfileDraft({ ...profileDraft, name: e.target.value })} style={{ marginTop: 4 }} />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>EMAIL</label>
                  <input className="saas-input" type="email" value={profileDraft.email} onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })} style={{ marginTop: 4 }} />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>PHONE</label>
                  <input className="saas-input" value={profileDraft.phone} onChange={(e) => setProfileDraft({ ...profileDraft, phone: e.target.value })} style={{ marginTop: 4 }} />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>HOME CITY</label>
                  <input className="saas-input" value={profileDraft.city} onChange={(e) => setProfileDraft({ ...profileDraft, city: e.target.value })} style={{ marginTop: 4 }} />
                </div>
              </div>
              <button type="submit" className="btn-primary btn-sm" style={{ marginTop: 14 }}>Save Profile</button>
            </form>

            <div className="saas-card saas-card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700 }}>Preferences</h2>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>DISPLAY CURRENCY</label>
                <select className="saas-select" value={state.currency} onChange={(e) => setCurrency(e.target.value as 'USD' | 'EUR' | 'INR')} style={{ marginTop: 4 }}>
                  <option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="INR">INR (₹)</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 14, background: '#f5f1e8' }}>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>Temperature Unit (°{state.tempUnit})</span>
                <button type="button" onClick={toggleTempUnit} className="btn-secondary btn-sm">Switch to °{state.tempUnit === 'C' ? 'F' : 'C'}</button>
              </div>
              {[
                { key: 'emailUpdates' as const, label: 'Booking & invoice email updates' },
                { key: 'tripReminders' as const, label: 'Pre-departure checklist reminders' },
                { key: 'offers' as const, label: 'Seasonal offers & postcards' },
              ].map((pref) => (
                <label key={pref.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13.5, cursor: 'pointer', padding: '4px 2px' }}>
                  <span>{pref.label}</span>
                  <input type="checkbox" checked={notifPrefs[pref.key]} onChange={() => setNotifPrefs((p) => ({ ...p, [pref.key]: !p[pref.key] }))} />
                </label>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

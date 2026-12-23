import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BarChart3,
  Bell,
  Building2,
  Bus,
  ChevronDown,
  Copy,
  CreditCard,
  Download,
  FileText,
  Handshake,
  LayoutDashboard,
  Lock,
  MapPin,
  Megaphone,
  MessageSquare,
  Package,
  Plus,
  RefreshCcw,
  Route,
  Settings,
  ShieldCheck,
  Tag,
  UserCheck,
  Users,
} from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { StatusBadge } from '../components/StatusBadge';
import { hasPermission, STAFF_ROLES } from '../utils/permissions';
import { BookingStatus, LeadStage, PackageRecord, StaffRole } from '../types/platform';
import { downloadDemoDocument, formatMoney } from '../services/platformServices';

const ADMIN_GROUPS = [
  {
    heading: 'Operations',
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { key: 'bookings', label: 'Bookings', icon: FileText },
      { key: 'leads', label: 'Enquiries & Leads', icon: UserCheck },
      { key: 'customers', label: 'Customers', icon: Users },
      { key: 'notifications', label: 'Notifications', icon: Bell },
    ],
  },
  {
    heading: 'Catalog & Supply',
    items: [
      { key: 'packages', label: 'Tour Packages', icon: Package },
      { key: 'destinations', label: 'Destinations', icon: MapPin },
      { key: 'itineraries', label: 'Itinerary Mgmt', icon: Route },
      { key: 'hotels', label: 'Hotels & Stays', icon: Building2 },
      { key: 'transport', label: 'Transportation', icon: Bus },
      { key: 'vendors', label: 'Vendors & Partners', icon: Handshake },
    ],
  },
  {
    heading: 'Growth & Finance',
    items: [
      { key: 'payments', label: 'Payments & Refunds', icon: CreditCard },
      { key: 'coupons', label: 'Offers & Coupons', icon: Tag },
      { key: 'reviews', label: 'Reviews', icon: MessageSquare },
      { key: 'content', label: 'Content Mgmt', icon: FileText },
      { key: 'campaigns', label: 'Campaigns', icon: Megaphone },
      { key: 'analytics', label: 'Reports & Analytics', icon: BarChart3 },
    ],
  },
  {
    heading: 'Governance',
    items: [
      { key: 'staff', label: 'Staff & Permissions', icon: ShieldCheck },
      { key: 'settings', label: 'System Settings', icon: Settings },
    ],
  },
];

const LEAD_STAGES: LeadStage[] = ['New Lead', 'Contacted', 'Qualified', 'Quotation Sent', 'Negotiation', 'Converted', 'Lost'];
const BOOKING_STATUSES: BookingStatus[] = ['Pending', 'Awaiting Payment', 'Confirmed', 'Processing', 'Completed', 'Cancelled', 'Refund Pending', 'Refunded'];
const PIE_COLORS = ['#1b3f6b', '#3a7bb8', '#f5b93b', '#6ea4d4', '#85a98f'];

export const AdminWorkspace: React.FC = () => {
  const { module = 'dashboard' } = useParams();
  const navigate = useNavigate();
  const {
    state,
    setActiveStaffRole,
    updateBookingStatus,
    assignBookingStaff,
    addBookingNote,
    captureDemoPayment,
    processRefund,
    updateLeadStage,
    convertLeadToBooking,
    savePackage,
    duplicatePackage,
    togglePackagePublish,
    saveCoupon,
    toggleCouponActive,
    moderateReview,
    toggleHotelStatus,
    toggleTransportStatus,
    toggleVendorVerified,
    cycleCampaignStatus,
    toggleGuidePublished,
    updateStaffRole,
    markNotificationsRead,
    resetDemoData,
    notify,
  } = useWander();

  const role = state.activeStaffRole;
  const canRefund = hasPermission(role, 'process_refunds');
  const canPublish = hasPermission(role, 'publish_packages');
  const canManageStaff = hasPermission(role, 'manage_staff');
  const canManageCoupons = hasPermission(role, 'manage_coupons');
  const canModerate = hasPermission(role, 'moderate_reviews');

  const [bookingFilter, setBookingFilter] = useState('All');
  const [bookingSearch, setBookingSearch] = useState('');
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState('');

  const [pkgModalOpen, setPkgModalOpen] = useState(false);
  const [newPkgTitle, setNewPkgTitle] = useState('');
  const [newPkgDest, setNewPkgDest] = useState('Santorini');
  const [newPkgPrice, setNewPkgPrice] = useState(1450);

  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponVal, setNewCouponVal] = useState(15);
  const [openGroups, setOpenGroups] = useState<string[]>(['Operations']);

  const toggleGroup = (heading: string) => {
    setOpenGroups((prev) =>
      prev.includes(heading) ? prev.filter((g) => g !== heading) : [...prev, heading],
    );
  };

  const kpis = useMemo(() => {
    const revenue = state.bookings
      .filter((b) => b.paymentStatus === 'Paid (Demo)')
      .reduce((s, b) => s + b.totalAmount, 0);
    const confirmed = state.bookings.filter((b) => b.status === 'Confirmed' || b.status === 'Completed').length;
    const pending = state.bookings.filter((b) => b.status === 'Awaiting Payment' || b.status === 'Pending' || b.status === 'Processing').length;
    const activeLeads = state.leads.filter((l) => l.stage !== 'Lost' && l.stage !== 'Converted').length;
    const convRate = state.leads.length ? Math.round((state.leads.filter((l) => l.stage === 'Converted').length / state.leads.length) * 100) : 0;
    return { revenue, totalBookings: state.bookings.length, confirmed, pending, activeLeads, convRate };
  }, [state.bookings, state.leads]);

  const revenueByDest = useMemo(() => {
    const map: Record<string, number> = {};
    state.bookings.forEach((b) => {
      map[b.destinationName] = (map[b.destinationName] || 0) + b.totalAmount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [state.bookings]);

  const statusBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    state.bookings.forEach((b) => {
      map[b.status] = (map[b.status] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [state.bookings]);

  const filteredBookings = state.bookings.filter((b) => {
    const matchStatus = bookingFilter === 'All' || b.status === bookingFilter;
    const q = bookingSearch.trim().toLowerCase();
    const matchQ = !q || `${b.reference} ${b.customerName} ${b.packageTitle} ${b.destinationName}`.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  const activeBooking = state.bookings.find((b) => b.id === selectedBookingId);
  const adminNotifs = state.notifications.filter((n) => n.audience === 'admin' || n.audience === 'both');

  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPkgTitle.trim()) return;
    const dest = state.destinations.find((d) => d.name === newPkgDest) ?? state.destinations[0];
    const pkg: PackageRecord = {
      id: `pkg-${Date.now()}`,
      slug: newPkgTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newPkgTitle.trim(),
      destinationId: dest.id,
      destinationName: dest.name,
      country: dest.country,
      category: 'International Tours',
      travelStyle: 'Luxury',
      accommodationType: 'Boutique Villa',
      badge: 'New Release',
      durationLabel: '6D / 5N',
      days: 6,
      groupSize: '2–8 Guests',
      departureDates: ['15 Nov 2026', '20 Apr 2027'],
      price: Number(newPkgPrice),
      originalPrice: Math.round(Number(newPkgPrice) * 1.18),
      rating: 4.9,
      reviewsCount: 1,
      image: dest.cardImage,
      gallery: dest.gallery,
      summary: `Curated ${dest.name} journey published live from the Wander Admin Console.`,
      highlights: ['Boutique stay', 'Private transfers', 'Curated local guide'],
      inclusions: ['5 nights accommodation', 'Daily breakfast', 'Private transfers'],
      exclusions: ['Airfare', 'Personal items'],
      mealsSummary: '5 Breakfasts',
      transportSummary: 'Private chauffeur transfers',
      accommodationSummary: 'Handpicked 5★ stay',
      itinerary: [{ day: 1, title: `Arrival in ${dest.name}`, description: 'Private pickup & welcome sunset evening.' }],
      faqs: [{ q: 'Can this departure be customized?', a: 'Yes, contact our concierge desk.' }],
      published: true,
      inventory: 10,
      featured: false,
      isDemo: true,
    };
    savePackage(pkg);
    setNewPkgTitle('');
    setPkgModalOpen(false);
  };

  const exportCsv = () => {
    const header = 'Reference,Customer,Package,Departure,Total,Payment,Status\n';
    const rows = state.bookings
      .map((b) => `${b.reference},"${b.customerName}","${b.packageTitle}",${b.departureDate},${b.totalAmount},${b.paymentStatus},${b.status}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wander-bookings-report.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notify('Bookings CSV exported');
  };

  return (
    <div className="workspace-shell">
      {/* Admin RBAC Sidebar */}
      <aside className="workspace-sidebar">
        <div style={{ padding: '4px 10px 12px', width: '100%' }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', color: '#6b7788' }}>Active Staff Role (Demo)</div>
          <select
            className="saas-select"
            value={role}
            onChange={(e) => setActiveStaffRole(e.target.value as StaffRole)}
            style={{ marginTop: 5, fontSize: 12.5, padding: '7px 10px', fontWeight: 700 }}
          >
            {STAFF_ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {ADMIN_GROUPS.map((grp) => {
          const containsActive = grp.items.some((i) => i.key === module);
          const expanded = openGroups.includes(grp.heading) || containsActive;
          return (
            <div key={grp.heading} style={{ width: '100%' }}>
              <button
                type="button"
                className="sidebar-group-toggle"
                onClick={() => toggleGroup(grp.heading)}
              >
                <span>{grp.heading}</span>
                <ChevronDown
                  size={13}
                  style={{
                    transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>
              {expanded &&
                grp.items.map((item) => {
                  const active = module === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => navigate(`/admin/${item.key}`)}
                      className={`workspace-nav-btn ${active ? 'active' : ''}`}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                        <item.icon size={14} /> {item.label}
                      </span>
                    </button>
                  );
                })}
            </div>
          );
        })}
      </aside>

      <main className="workspace-main">
        {/* 1. DASHBOARD */}
        {module === 'dashboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h1 className="font-display" style={{ fontSize: 30 }}>Operations Dashboard</h1>
                <p style={{ fontSize: 13.5, color: '#617082' }}>Live metrics synced with Customer storefront · Simulated demo figures.</p>
              </div>
              <button type="button" onClick={exportCsv} className="btn-secondary btn-sm"><Download size={14} /> Export CSV</button>
            </div>

            <div className="kpi-grid">
              <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788', fontWeight: 600 }}>Collected Revenue (Demo)</div><div style={{ fontSize: 28, fontWeight: 800, color: '#1b3f6b', marginTop: 4 }}>{formatMoney(kpis.revenue, state.currency)}</div></div>
              <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788', fontWeight: 600 }}>Total Bookings</div><div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{kpis.totalBookings}</div><div style={{ fontSize: 11.5, color: '#1a6d41', fontWeight: 600 }}>{kpis.confirmed} confirmed · {kpis.pending} active</div></div>
              <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788', fontWeight: 600 }}>Active Enquiries</div><div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{kpis.activeLeads}</div></div>
              <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788', fontWeight: 600 }}>Lead Conversion</div><div style={{ fontSize: 28, fontWeight: 800, color: '#1b3f6b', marginTop: 4 }}>{kpis.convRate}%</div></div>
            </div>

            <div className="catalog-grid-2">
              <div className="saas-card saas-card-pad">
                <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Booking Value by Destination</h2>
                <div style={{ width: '100%', height: 240 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueByDest}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5dfd3" />
                      <XAxis dataKey="name" fontSize={12} />
                      <YAxis fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#1b3f6b" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="saas-card saas-card-pad">
                <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Bookings by Status</h2>
                <div style={{ width: '100%', height: 240 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={statusBreakdown} dataKey="value" nameKey="name" outerRadius={86} label>
                        {statusBreakdown.map((_, idx) => <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="saas-card saas-card-pad">
              <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>Recent Activity</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {state.auditLogs.slice(0, 6).map((log) => (
                  <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '8px 10px', borderRadius: 10, background: '#f7f3ea', flexWrap: 'wrap', gap: 6 }}>
                    <span><strong>{log.actor}</strong> ({log.role}) — {log.action} · <em>{log.target}</em></span>
                    <span style={{ fontSize: 11.5, color: '#6b7788' }}>{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. BOOKINGS */}
        {module === 'bookings' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <h1 className="font-display" style={{ fontSize: 30 }}>Booking Operations</h1>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input className="saas-input" style={{ width: 220 }} placeholder="Search ref, guest..." value={bookingSearch} onChange={(e) => setBookingSearch(e.target.value)} />
                <select className="saas-select" style={{ width: 170 }} value={bookingFilter} onChange={(e) => setBookingFilter(e.target.value)}>
                  <option value="All">All Statuses</option>
                  {BOOKING_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Ref</th><th>Customer</th><th>Package</th><th>Staff</th><th>Total</th><th>Payment</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {filteredBookings.map((b) => (
                    <tr key={b.id}>
                      <td><strong>{b.reference}</strong></td>
                      <td>{b.customerName}</td>
                      <td>{b.packageTitle}</td>
                      <td>
                        <select className="saas-select" style={{ padding: '5px 8px', fontSize: 12 }} value={b.assignedStaff} onChange={(e) => assignBookingStaff(b.id, e.target.value)}>
                          {state.staff.map((st) => <option key={st.id} value={st.name}>{st.name}</option>)}
                        </select>
                      </td>
                      <td><strong>{formatMoney(b.totalAmount, state.currency)}</strong></td>
                      <td><StatusBadge status={b.paymentStatus} /></td>
                      <td>
                        <select className="saas-select" style={{ padding: '5px 8px', fontSize: 12 }} value={b.status} onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}>
                          {BOOKING_STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                        </select>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {b.paymentStatus === 'Unpaid' && (
                            <button type="button" onClick={() => captureDemoPayment(b.id)} className="btn-primary btn-sm">Capture</button>
                          )}
                          <button type="button" onClick={() => setSelectedBookingId(b.id)} className="btn-secondary btn-sm">Details</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {activeBooking && (
              <div className="saas-card saas-card-pad" style={{ marginTop: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 className="font-display" style={{ fontSize: 22 }}>{activeBooking.reference} · {activeBooking.packageTitle}</h3>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() => downloadDemoDocument(`Invoice ${activeBooking.reference}`, activeBooking.reference, { Customer: activeBooking.customerName, Total: formatMoney(activeBooking.totalAmount, state.currency), Status: activeBooking.status })}
                    >
                      <Download size={13} /> Invoice
                    </button>
                    <button type="button" onClick={() => setSelectedBookingId(null)} className="btn-secondary btn-sm">Close</button>
                  </div>
                </div>
                {activeBooking.modificationRequest && (
                  <div style={{ marginTop: 10, padding: 10, borderRadius: 10, background: '#faefd3', fontSize: 13 }}>
                    <strong>Modification Request:</strong> {activeBooking.modificationRequest}
                  </div>
                )}
                {activeBooking.cancellationReason && (
                  <div style={{ marginTop: 10, padding: 10, borderRadius: 10, background: '#fbe6e6', fontSize: 13 }}>
                    <strong>Cancellation Reason:</strong> {activeBooking.cancellationReason}
                  </div>
                )}
                <div style={{ marginTop: 12 }}>
                  <strong style={{ fontSize: 13 }}>Internal Notes</strong>
                  <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                    <input className="saas-input" placeholder="Add internal note..." value={noteInput} onChange={(e) => setNoteInput(e.target.value)} />
                    <button type="button" onClick={() => { addBookingNote(activeBooking.id, noteInput); setNoteInput(''); }} className="btn-primary btn-sm">Add</button>
                  </div>
                  <ul style={{ marginTop: 10, paddingLeft: 18, fontSize: 13, color: '#4e5d70' }}>
                    {activeBooking.internalNotes.map((n, i) => <li key={i}>{n}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. ENQUIRIES & CRM LEADS KANBAN */}
        {module === 'leads' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 6 }}>CRM & Lead Pipeline</h1>
            <p style={{ fontSize: 13.5, color: '#617082', marginBottom: 16 }}>Trip Planner briefs and Itinerary Quote requests automatically appear inside New Lead.</p>
            <div className="crm-board">
              {LEAD_STAGES.map((stage) => {
                const items = state.leads.filter((l) => l.stage === stage);
                return (
                  <div key={stage} className="crm-col">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 800, color: '#1b3f6b', marginBottom: 10 }}>
                      <span>{stage}</span>
                      <span>{items.length}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {items.map((l) => (
                        <div key={l.id} style={{ background: '#fff', border: '1px solid rgba(26,42,63,0.08)', borderRadius: 12, padding: 11 }}>
                          <div style={{ fontWeight: 700, fontSize: 13 }}>{l.customerName}</div>
                          <div style={{ fontSize: 11.5, color: '#617082', marginTop: 2 }}>{l.destination} · {l.travelers}g · {formatMoney(l.budget, state.currency)}</div>
                          <div style={{ fontSize: 10.5, color: '#1b3f6b', fontWeight: 700, marginTop: 4 }}>{l.source}</div>
                          <select
                            className="saas-select"
                            value={l.stage}
                            onChange={(e) => updateLeadStage(l.id, e.target.value as LeadStage)}
                            style={{ marginTop: 8, padding: '4px 6px', fontSize: 11.5 }}
                          >
                            {LEAD_STAGES.map((st) => <option key={st} value={st}>{st}</option>)}
                          </select>
                          {l.stage !== 'Converted' && (
                            <button type="button" onClick={() => convertLeadToBooking(l.id)} className="btn-primary btn-sm" style={{ width: '100%', marginTop: 6 }}>
                              Convert → Booking
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. CUSTOMERS */}
        {module === 'customers' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Customers</h1>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Name</th><th>Email</th><th>City</th><th>Tier</th><th>Segment</th><th>Points</th><th>Total Spent</th></tr></thead>
                <tbody>
                  {state.customers.map((c) => (
                    <tr key={c.id}>
                      <td><strong>{c.name}</strong></td>
                      <td>{c.email}</td>
                      <td>{c.city}</td>
                      <td><StatusBadge status={c.tier} /></td>
                      <td>{c.segment}</td>
                      <td>{c.loyaltyPoints.toLocaleString()}</td>
                      <td><strong>{formatMoney(c.totalSpent, state.currency)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. TOUR PACKAGES CRUD */}
        {module === 'packages' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h1 className="font-display" style={{ fontSize: 30 }}>Tour Packages</h1>
                <p style={{ fontSize: 13, color: '#617082' }}>Publishing/unpublishing updates the public storefront & search instantly.</p>
              </div>
              <button type="button" disabled={!canPublish} onClick={() => setPkgModalOpen((v) => !v)} className="btn-primary" style={{ opacity: canPublish ? 1 : 0.45 }}>
                {canPublish ? <Plus size={15} /> : <Lock size={14} />} Create Package
              </button>
            </div>

            {pkgModalOpen && (
              <form onSubmit={handleCreatePackage} className="saas-card saas-card-pad" style={{ marginBottom: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, alignItems: 'end' }}>
                <div><label style={{ fontSize: 11, fontWeight: 700 }}>TITLE</label><input className="saas-input" value={newPkgTitle} onChange={(e) => setNewPkgTitle(e.target.value)} placeholder="e.g. Aegean Autumn Retreat" /></div>
                <div><label style={{ fontSize: 11, fontWeight: 700 }}>DESTINATION</label><select className="saas-select" value={newPkgDest} onChange={(e) => setNewPkgDest(e.target.value)}>{state.destinations.map((d) => <option key={d.id}>{d.name}</option>)}</select></div>
                <div><label style={{ fontSize: 11, fontWeight: 700 }}>PRICE (USD)</label><input type="number" className="saas-input" value={newPkgPrice} onChange={(e) => setNewPkgPrice(Number(e.target.value))} /></div>
                <button type="submit" className="btn-primary">Publish Live</button>
              </form>
            )}

            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Package</th><th>Destination</th><th>Category</th><th>Price</th><th>Seats</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {state.packages.map((p) => (
                    <tr key={p.id}>
                      <td><strong>{p.title}</strong></td>
                      <td>{p.destinationName}</td>
                      <td>{p.category}</td>
                      <td>{formatMoney(p.price, state.currency)}</td>
                      <td>{p.inventory}</td>
                      <td><StatusBadge status={p.published ? 'Published' : 'Draft'} /></td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button type="button" disabled={!canPublish} onClick={() => togglePackagePublish(p.id)} className="btn-secondary btn-sm" style={{ opacity: canPublish ? 1 : 0.45 }}>
                            {p.published ? 'Unpublish' : 'Publish'}
                          </button>
                          <button type="button" onClick={() => duplicatePackage(p.id)} className="btn-secondary btn-sm" title="Duplicate"><Copy size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 6. PAYMENTS & REFUNDS */}
        {(module === 'payments' || module === 'refunds') && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <h1 className="font-display" style={{ fontSize: 30 }}>Payments & Refunds</h1>
            {!canRefund && (
              <div style={{ padding: 12, borderRadius: 12, background: '#faefd3', fontSize: 13, fontWeight: 600 }}>
                <Lock size={13} style={{ display: 'inline', marginRight: 6 }} />
                Role <strong>{role}</strong> has read-only access to Refunds. Switch to <strong>Finance Manager</strong> or <strong>Super Admin</strong> to approve payouts.
              </div>
            )}
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Ref</th><th>Customer</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  {state.payments.map((p) => (
                    <tr key={p.id}><td><strong>{p.bookingRef}</strong></td><td>{p.customerName}</td><td>{p.method}</td><td><strong>{formatMoney(p.amount, state.currency)}</strong></td><td><StatusBadge status={p.status} /></td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="saas-card saas-card-pad">
              <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Refund Requests</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {state.refunds.map((r) => (
                  <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 12, background: '#f6f2e9', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <strong>{r.bookingRef} · {r.customerName}</strong> — {formatMoney(r.amount, state.currency)}
                      <div style={{ fontSize: 12, color: '#617082' }}>{r.reason}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <StatusBadge status={r.status} />
                      {r.status !== 'Refunded' && canRefund && (
                        <>
                          <button type="button" onClick={() => processRefund(r.id, 'Refunded')} className="btn-primary btn-sm">Mark Refunded</button>
                          <button type="button" onClick={() => processRefund(r.id, 'Declined')} className="btn-secondary btn-sm">Decline</button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 7. OFFERS & COUPONS */}
        {module === 'coupons' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Offers & Coupons</h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newCouponCode.trim() || !canManageCoupons) return;
                saveCoupon({
                  id: `cpn-${Date.now()}`,
                  code: newCouponCode.trim().toUpperCase(),
                  description: `${newCouponVal}% live promo code`,
                  discountType: 'percent',
                  value: newCouponVal,
                  minOrder: 500,
                  validUntil: '2027-06-30',
                  usageCount: 0,
                  active: true,
                  isDemo: true,
                });
                setNewCouponCode('');
              }}
              className="saas-card saas-card-pad"
              style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}
            >
              <input className="saas-input" style={{ width: 200 }} placeholder="NEW CODE (e.g. AUTUMN15)" value={newCouponCode} onChange={(e) => setNewCouponCode(e.target.value)} />
              <input type="number" className="saas-input" style={{ width: 110 }} value={newCouponVal} onChange={(e) => setNewCouponVal(Number(e.target.value))} />
              <button type="submit" disabled={!canManageCoupons} className="btn-primary btn-sm" style={{ opacity: canManageCoupons ? 1 : 0.45 }}>Create % Coupon</button>
            </form>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Code</th><th>Discount</th><th>Min Order</th><th>Uses</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {state.coupons.map((c) => (
                    <tr key={c.id}>
                      <td><strong>{c.code}</strong></td>
                      <td>{c.discountType === 'percent' ? `${c.value}%` : `$${c.value}`}</td>
                      <td>{formatMoney(c.minOrder, state.currency)}</td>
                      <td>{c.usageCount}</td>
                      <td><StatusBadge status={c.active ? 'Active' : 'Paused'} /></td>
                      <td><button type="button" onClick={() => toggleCouponActive(c.id)} className="btn-secondary btn-sm">{c.active ? 'Pause' : 'Activate'}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 8. REVIEWS MODERATION */}
        {module === 'reviews' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 6 }}>Reviews Moderation</h1>
            <p style={{ fontSize: 13.5, color: '#617082', marginBottom: 16 }}>Approved & Featured reviews appear live on Public Packages and Home testimonials.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {state.reviews.map((r) => (
                <div key={r.id} className="saas-card saas-card-pad">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <div><strong>{r.authorName}</strong> on <em>{r.packageTitle}</em> · ★ {r.rating}</div>
                    <StatusBadge status={r.status} />
                  </div>
                  <p style={{ fontSize: 13.5, color: '#455569', marginTop: 8 }}>“{r.quote}”</p>
                  {canModerate && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                      <button type="button" onClick={() => moderateReview(r.id, 'Featured')} className="btn-primary btn-sm">Approve & Feature</button>
                      <button type="button" onClick={() => moderateReview(r.id, 'Approved')} className="btn-secondary btn-sm">Approve</button>
                      <button type="button" onClick={() => moderateReview(r.id, 'Rejected')} className="btn-secondary btn-sm">Reject</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 9. HOTELS, TRANSPORT, VENDORS, DESTINATIONS, ITINERARIES, CONTENT, CAMPAIGNS, ANALYTICS, STAFF, NOTIFICATIONS, SETTINGS */}
        {module === 'destinations' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Destinations Catalog</h1>
            <div className="catalog-grid-3">
              {state.destinations.map((d) => (
                <div
                  key={d.id}
                  onClick={() => navigate(`/destinations/${d.slug}`)}
                  className="saas-card editorial-card"
                  style={{ overflow: 'hidden', cursor: 'pointer' }}
                >
                  <img src={d.cardImage} alt={d.name} className="zoom-img" style={{ width: '100%', height: 148, objectFit: 'cover' }} />
                  <div style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{d.name}, {d.country}</div>
                      <div style={{ fontSize: 12, color: '#6b7788' }}>{d.scope} · Est. {formatMoney(d.estimatedBudget, state.currency)}</div>
                    </div>
                    <span className="status-badge badge-blue">Open</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {module === 'itineraries' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <h1 className="font-display" style={{ fontSize: 30 }}>Itinerary Management</h1>
              <button type="button" onClick={() => navigate('/itinerary-builder')} className="btn-primary btn-sm"><Plus size={14} /> Open Builder</button>
            </div>
            <div className="catalog-grid-2">
              {state.customItineraries.map((it) => (
                <div key={it.id} className="saas-card saas-card-pad">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><strong>{it.title}</strong><StatusBadge status={it.status} /></div>
                  <div style={{ fontSize: 13, color: '#617082', marginTop: 4 }}>{it.cities.join(' → ')} · {it.days.length} days · Est. {formatMoney(it.estimatedTotal, state.currency)}</div>
                  <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {it.days.map((d) => (
                      <div key={d.day} style={{ fontSize: 12, padding: '6px 10px', borderRadius: 10, background: '#f5f1e8' }}>
                        <strong>D{d.day} ({d.city}):</strong> {d.hotel} · {d.activity}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {module === 'hotels' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Hotels & Accommodation</h1>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Property</th><th>Destination</th><th>Style</th><th>Rate</th><th>Rooms</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {state.hotels.map((h) => (
                    <tr key={h.id}>
                      <td><strong>{h.name}</strong></td><td>{h.destinationName}</td><td>{h.style}</td><td>{formatMoney(h.pricePerNight, state.currency)}</td><td>{h.roomsAvailable}</td><td><StatusBadge status={h.status} /></td>
                      <td><button type="button" onClick={() => toggleHotelStatus(h.id)} className="btn-secondary btn-sm">{h.status === 'Active' ? 'Pause' : 'Activate'}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {module === 'transport' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Transportation</h1>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Provider</th><th>Mode</th><th>Route</th><th>Duration</th><th>Rate</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {state.transports.map((t) => (
                    <tr key={t.id}>
                      <td><strong>{t.provider}</strong></td><td>{t.mode}</td><td>{t.route}</td><td>{t.duration}</td><td>{formatMoney(t.price, state.currency)}</td><td><StatusBadge status={t.status} /></td>
                      <td><button type="button" onClick={() => toggleTransportStatus(t.id)} className="btn-secondary btn-sm">{t.status === 'Active' ? 'Set Maintenance' : 'Activate'}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {module === 'vendors' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Vendors & Partners</h1>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Vendor</th><th>Type</th><th>Region</th><th>Rating</th><th>Verified</th><th>Pending Payout</th><th>Action</th></tr></thead>
                <tbody>
                  {state.vendors.map((v) => (
                    <tr key={v.id}>
                      <td><strong>{v.name}</strong></td><td>{v.type}</td><td>{v.region}</td><td>★ {v.rating}</td><td><StatusBadge status={v.verified ? 'Approved' : 'Pending'} /></td><td>{formatMoney(v.settlementPending, state.currency)}</td>
                      <td><button type="button" onClick={() => toggleVendorVerified(v.id)} className="btn-secondary btn-sm">{v.verified ? 'Revoke' : 'Verify'}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {module === 'content' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Content Management</h1>
            <div className="catalog-grid-3">
              {state.guides.map((g) => (
                <div key={g.id} className="saas-card" style={{ overflow: 'hidden' }}>
                  <img src={g.image} alt={g.title} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                  <div style={{ padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <StatusBadge status={g.published ? 'Published' : 'Draft'} />
                      <button type="button" onClick={() => toggleGuidePublished(g.id)} className="btn-secondary btn-sm">
                        {g.published ? 'Unpublish' : 'Publish'}
                      </button>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14, marginTop: 8 }}>{g.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {module === 'campaigns' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Marketing Campaigns</h1>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Campaign</th><th>Channel</th><th>Segment</th><th>Reach</th><th>Conv. Rate</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {state.campaigns.map((c) => (
                    <tr key={c.id}>
                      <td><strong>{c.name}</strong></td><td>{c.channel}</td><td>{c.segment}</td><td>{c.reach.toLocaleString()}</td><td>{c.conversionRate}</td><td><StatusBadge status={c.status} /></td>
                      <td><button type="button" onClick={() => cycleCampaignStatus(c.id)} className="btn-secondary btn-sm">Cycle Status</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {module === 'analytics' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h1 className="font-display" style={{ fontSize: 30 }}>Reports & Analytics</h1>
              <button type="button" onClick={exportCsv} className="btn-primary btn-sm"><Download size={14} /> Export CSV Report</button>
            </div>
            <div className="saas-card saas-card-pad" style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByDest}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5dfd3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#28578f" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {module === 'staff' && (
          <div>
            <h1 className="font-display" style={{ fontSize: 30, marginBottom: 14 }}>Staff & Permissions</h1>
            {!canManageStaff && (
              <div style={{ marginBottom: 14, padding: 12, borderRadius: 12, background: '#faefd3', fontSize: 13 }}>
                <Lock size={13} style={{ display: 'inline', marginRight: 6 }} /> Only <strong>Super Admin</strong> can edit staff role assignments.
              </div>
            )}
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
                <tbody>
                  {state.staff.map((st) => (
                    <tr key={st.id}>
                      <td><strong>{st.name}</strong></td>
                      <td>{st.email}</td>
                      <td>
                        {canManageStaff ? (
                          <select
                            className="saas-select"
                            style={{ padding: '5px 9px', fontSize: 12, width: 'auto' }}
                            value={st.role}
                            onChange={(e) => updateStaffRole(st.id, e.target.value as StaffRole)}
                          >
                            {STAFF_ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                          </select>
                        ) : (
                          <StatusBadge status={st.role} />
                        )}
                      </td>
                      <td><StatusBadge status={st.active ? 'Active' : 'Paused'} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {module === 'notifications' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h1 className="font-display" style={{ fontSize: 30 }}>Operations Alerts</h1>
              <button type="button" onClick={() => markNotificationsRead('admin')} className="btn-secondary btn-sm">Mark all read</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {adminNotifs.map((n) => (
                <div key={n.id} className="saas-card saas-card-pad">
                  <strong>{n.title}</strong>
                  <p style={{ fontSize: 13, color: '#536174', marginTop: 3 }}>{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {module === 'settings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h1 className="font-display" style={{ fontSize: 30 }}>System Settings & Audit Log</h1>
            <div className="saas-card saas-card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <strong>Reset Demo Environment</strong>
                <div style={{ fontSize: 13, color: '#617082' }}>Clears local edits and restores original sample data across all tabs.</div>
              </div>
              <button type="button" onClick={resetDemoData} className="btn-secondary"><RefreshCcw size={14} /> Reset Demo Data</button>
            </div>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Timestamp</th><th>Actor</th><th>Role</th><th>Action</th><th>Target</th></tr></thead>
                <tbody>
                  {state.auditLogs.map((a) => (
                    <tr key={a.id}><td>{a.timestamp}</td><td><strong>{a.actor}</strong></td><td>{a.role}</td><td>{a.action}</td><td>{a.target}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

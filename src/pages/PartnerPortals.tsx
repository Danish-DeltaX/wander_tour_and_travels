import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Building2, Briefcase } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { StatusBadge } from '../components/StatusBadge';
import { formatMoney } from '../services/platformServices';

export const PartnerPortals: React.FC = () => {
  const { portal = 'agent' } = useParams();
  const { state, toggleHotelStatus, notify } = useWander();
  const [markup, setMarkup] = useState(12);

  const totalCommission = state.agentBookings.reduce((s, b) => s + b.commissionAmount, 0);

  return (
    <div className="page-wrap">
      <div className="page-hero-banner" style={{ minHeight: 166 }}>
        <img src="/images/bali.jpg" alt="Tropical coastline" className="banner-bg" />
        <div style={{ color: '#fff', maxWidth: 560 }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.95rem, 3vw, 2.55rem)', lineHeight: 1.08 }}>
            {portal === 'vendor' ? 'Vendor & Supplier Portal' : 'Travel Agent Portal'}
          </h1>
          <p style={{ fontSize: 14, opacity: 0.92, marginTop: 5 }}>
            Isolated B2B workspace preview kept cleanly separate from customer-facing navigation.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/partners/agent" className={portal === 'agent' ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}>
            <Briefcase size={14} /> Agent Portal
          </Link>
          <Link to="/partners/vendor" className={portal === 'vendor' ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'}>
            <Building2 size={14} /> Vendor Portal
          </Link>
        </div>
      </div>

      {portal === 'agent' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="kpi-grid">
            <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788' }}>Partner Agency</div><div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>Meridian Travel House</div></div>
            <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788' }}>Tier Commission</div><div style={{ fontSize: 26, fontWeight: 800, color: '#1b3f6b', marginTop: 4 }}>{markup}%</div></div>
            <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788' }}>Total Commission</div><div style={{ fontSize: 26, fontWeight: 800, color: '#1a6d41', marginTop: 4 }}>{formatMoney(totalCommission, state.currency)}</div></div>
            <div className="saas-card saas-card-pad"><div style={{ fontSize: 12, color: '#6b7788' }}>Agent Bookings</div><div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{state.agentBookings.length}</div></div>
          </div>

          <div className="saas-card saas-card-pad">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700 }}>Partner Net Rates (Live Catalog)</h2>
              <label style={{ fontSize: 12.5, fontWeight: 600 }}>
                Commission Preview: <input type="range" min={8} max={18} value={markup} onChange={(e) => setMarkup(Number(e.target.value))} /> {markup}%
              </label>
            </div>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead><tr><th>Package</th><th>Retail Price</th><th>Partner Net</th><th>Est. Commission</th><th>Action</th></tr></thead>
                <tbody>
                  {state.packages.filter((p) => p.published).slice(0, 5).map((p) => {
                    const comm = Math.round((p.price * markup) / 100);
                    return (
                      <tr key={p.id}>
                        <td><strong>{p.title}</strong></td>
                        <td>{formatMoney(p.price, state.currency)}</td>
                        <td>{formatMoney(p.price - comm, state.currency)}</td>
                        <td><strong style={{ color: '#1a6d41' }}>{formatMoney(comm, state.currency)}</strong></td>
                        <td><button type="button" onClick={() => notify(`B2B quote generated for ${p.title}`)} className="btn-secondary btn-sm">Generate Quote</button></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="data-table-wrap">
          <table className="data-table">
            <thead><tr><th>Property</th><th>Destination</th><th>Style</th><th>Rooms</th><th>Rate / Night</th><th>Inventory Status</th><th>Action</th></tr></thead>
            <tbody>
              {state.hotels.map((h) => (
                <tr key={h.id}>
                  <td><strong>{h.name}</strong></td>
                  <td>{h.destinationName}</td>
                  <td>{h.style}</td>
                  <td>{h.roomsAvailable}</td>
                  <td>{formatMoney(h.pricePerNight, state.currency)}</td>
                  <td><StatusBadge status={h.status} /></td>
                  <td><button type="button" onClick={() => toggleHotelStatus(h.id)} className="btn-secondary btn-sm">Toggle Availability</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

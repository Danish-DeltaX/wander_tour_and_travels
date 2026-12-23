import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { formatMoney } from '../services/platformServices';

export const ComparePackagesPage: React.FC = () => {
  const { state, toggleCompare } = useWander();
  const list = state.packages.filter((p) => state.compareIds.includes(p.id));
  const available = state.packages.filter((p) => p.published && !state.compareIds.includes(p.id));

  return (
    <div className="page-wrap">
      <div className="page-hero-banner" style={{ minHeight: 158 }}>
        <img src="/images/ocean-breeze.jpg" alt="Golden ocean horizon" className="banner-bg" />
        <div style={{ color: '#fff' }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.95rem, 3vw, 2.55rem)', lineHeight: 1.08 }}>
            Compare Packages
          </h1>
          <p style={{ fontSize: 14, opacity: 0.92, marginTop: 5 }}>
            Side-by-side matrix of up to 3 shortlisted departures.
          </p>
        </div>
        {list.length < 3 && available.length > 0 && (
          <select
            className="saas-select"
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) toggleCompare(e.target.value);
              e.target.value = '';
            }}
            style={{ width: 250, background: 'rgba(255,252,246,0.95)' }}
          >
            <option value="">+ Add package to compare...</option>
            {available.map((p) => (
              <option key={p.id} value={p.id}>{p.title} ({formatMoney(p.price, state.currency)})</option>
            ))}
          </select>
        )}
      </div>

      {list.length === 0 ? (
        <div className="saas-card saas-card-pad" style={{ textAlign: 'center', padding: '56px 20px' }}>
          <div style={{ fontWeight: 700, fontSize: 17 }}>No packages selected yet</div>
          <p style={{ fontSize: 13.5, color: '#617082', marginTop: 6 }}>Add packages using the picker above or browse the catalog.</p>
          <Link to="/packages" className="btn-primary" style={{ marginTop: 16 }}>
            <Plus size={14} /> Browse Packages
          </Link>
        </div>
      ) : (
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Attribute</th>
                {list.map((p) => (
                  <th key={p.id} style={{ minWidth: 220 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#19293e', fontSize: 13 }}>{p.title}</span>
                      <button type="button" onClick={() => toggleCompare(p.id)} className="btn-secondary btn-sm" style={{ padding: 5 }} aria-label="Remove"><Trash2 size={12} /></button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Preview</strong></td>
                {list.map((p) => <td key={p.id}><img src={p.image} alt={p.title} style={{ width: '100%', height: 126, objectFit: 'cover', borderRadius: 14, border: '2px solid #fff' }} /></td>)}
              </tr>
              <tr><td><strong>Destination</strong></td>{list.map((p) => <td key={p.id}>{p.destinationName}, {p.country}</td>)}</tr>
              <tr><td><strong>Price / Guest</strong></td>{list.map((p) => <td key={p.id}><strong style={{ color: '#1b3f6b', fontSize: 16 }}>{formatMoney(p.price, state.currency)}</strong></td>)}</tr>
              <tr><td><strong>Duration</strong></td>{list.map((p) => <td key={p.id}>{p.durationLabel}</td>)}</tr>
              <tr><td><strong>Category</strong></td>{list.map((p) => <td key={p.id}>{p.category}</td>)}</tr>
              <tr><td><strong>Rating</strong></td>{list.map((p) => <td key={p.id}>★ {p.rating} ({p.reviewsCount})</td>)}</tr>
              <tr><td><strong>Accommodation</strong></td>{list.map((p) => <td key={p.id}>{p.accommodationSummary}</td>)}</tr>
              <tr><td><strong>Meals</strong></td>{list.map((p) => <td key={p.id}>{p.mealsSummary}</td>)}</tr>
              <tr><td><strong>Next Departure</strong></td>{list.map((p) => <td key={p.id}>{p.departureDates[0]}</td>)}</tr>
              <tr>
                <td><strong>Action</strong></td>
                {list.map((p) => (
                  <td key={p.id}>
                    <Link to={`/book/${p.id}`} className="btn-primary btn-sm" style={{ width: '100%' }}>
                      Book Now
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

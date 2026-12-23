import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Save, Send, Share2, Trash2 } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { formatMoney } from '../services/platformServices';
import { PlanningTabs } from '../components/PlanningTabs';

interface BuilderDay {
  day: number;
  city: string;
  hotel: string;
  activity: string;
  transport: string;
  estCost: number;
}

export const ItineraryBuilderPage: React.FC = () => {
  const { state, saveCustomItinerary, requestItineraryQuote, notify } = useWander();
  const [title, setTitle] = useState('European Coast & Alps Custom Loop');
  const [startDate, setStartDate] = useState('2027-06-04');
  const [travelers, setTravelers] = useState(2);
  const [days, setDays] = useState<BuilderDay[]>([
    { day: 1, city: 'Santorini', hotel: 'Canaves Cliff Suites', activity: 'Caldera Sunset Catamaran', transport: 'Private Transfer', estCost: 560 },
    { day: 2, city: 'Amalfi Coast', hotel: 'Villa Limone Vista', activity: 'Lemon Grove Pasta Class', transport: 'Direct Flight + SUV', estCost: 720 },
    { day: 3, city: 'Interlaken', hotel: 'Lake Brienz Timber Lodge', activity: 'Lakeside Tandem Paragliding', transport: 'Scenic Rail', estCost: 690 },
  ]);

  const totalCost = days.reduce((sum, d) => sum + d.estCost, 0) * travelers;
  const uniqueCities = Array.from(new Set(days.map((d) => d.city)));

  const addDay = () => {
    setDays((prev) => [
      ...prev,
      {
        day: prev.length + 1,
        city: state.destinations[prev.length % state.destinations.length].name,
        hotel: state.hotels[prev.length % state.hotels.length].name,
        activity: state.activities[prev.length % state.activities.length].title,
        transport: 'Private Transfer',
        estCost: 480,
      },
    ]);
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= days.length) return;
    const copy = [...days];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setDays(copy.map((d, i) => ({ ...d, day: i + 1 })));
  };

  const updateDay = (idx: number, patch: Partial<BuilderDay>) => {
    setDays((prev) => prev.map((d, i) => (i === idx ? { ...d, ...patch } : d)));
  };

  const handleSave = (requestQuote: boolean) => {
    const saved = saveCustomItinerary({
      title,
      cities: uniqueCities,
      travelers,
      startDate,
      days,
      estimatedTotal: totalCost,
      status: requestQuote ? 'Quote Requested' : 'Saved',
    });
    if (requestQuote) requestItineraryQuote(saved.id);
  };

  return (
    <div className="page-wrap">
      <PlanningTabs />
      <div className="page-hero-banner" style={{ minHeight: 162 }}>
        <img src="/images/interlaken.jpg" alt="Alpine lakes" className="banner-bg" />
        <div style={{ color: '#fff', maxWidth: 540 }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.95rem, 3vw, 2.55rem)', lineHeight: 1.08 }}>
            Custom Itinerary Builder
          </h1>
          <p style={{ fontSize: 14, opacity: 0.92, marginTop: 5 }}>
            Arrange cities, attach hotels, activities & transport, track live costs, and request a formal quote.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              navigator.clipboard?.writeText(`${window.location.origin}/account/planner?share=${encodeURIComponent(title)}`).catch(() => {});
              notify('Shareable itinerary link copied (Demo preview)');
            }}
          >
            <Share2 size={14} /> Share Link
          </button>
          <button type="button" className="btn-secondary" onClick={() => handleSave(false)}>
            <Save size={14} /> Save Draft
          </button>
          <button type="button" className="btn-primary" onClick={() => handleSave(true)}>
            <Send size={14} /> Request Quote
          </button>
        </div>
      </div>

      <div className="detail-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="saas-card saas-card-pad" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>ITINERARY TITLE</label>
              <input className="saas-input" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>START DATE</label>
              <input type="date" className="saas-input" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 4 }}>TRAVELLERS</label>
              <input type="number" min={1} max={12} className="saas-input" value={travelers} onChange={(e) => setTravelers(Math.max(1, Number(e.target.value)))} />
            </div>
          </div>

          {days.map((d, idx) => (
            <div key={`${d.day}-${idx}`} className="saas-card saas-card-pad">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img
                    src={state.destinations.find((x) => x.name === d.city)?.cardImage ?? '/images/santorini-card.jpg'}
                    alt={d.city}
                    style={{ width: 42, height: 34, borderRadius: 9, objectFit: 'cover', border: '2px solid #fff' }}
                  />
                  <span style={{ padding: '4px 10px', borderRadius: 99, background: '#e3eef8', color: '#1b3f6b', fontWeight: 800, fontSize: 12 }}>
                    Day {d.day}
                  </span>
                  <strong>{d.city}</strong>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="btn-secondary btn-sm" onClick={() => move(idx, -1)} aria-label="Move up"><ArrowUp size={13} /></button>
                  <button type="button" className="btn-secondary btn-sm" onClick={() => move(idx, 1)} aria-label="Move down"><ArrowDown size={13} /></button>
                  {days.length > 1 && (
                    <button type="button" className="btn-secondary btn-sm" onClick={() => setDays((prev) => prev.filter((_, i) => i !== idx).map((x, i) => ({ ...x, day: i + 1 })))}>
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
                <div>
                  <label style={{ fontSize: 10.5, fontWeight: 700, color: '#6b7788' }}>CITY</label>
                  <select className="saas-select" value={d.city} onChange={(e) => updateDay(idx, { city: e.target.value })}>
                    {state.destinations.map((dest) => <option key={dest.id} value={dest.name}>{dest.name}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 10.5, fontWeight: 700, color: '#6b7788' }}>HOTEL</label>
                  <select className="saas-select" value={d.hotel} onChange={(e) => updateDay(idx, { hotel: e.target.value })}>
                    {state.hotels.map((h) => <option key={h.id} value={h.name}>{h.name}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 10.5, fontWeight: 700, color: '#6b7788' }}>ACTIVITY</label>
                  <select className="saas-select" value={d.activity} onChange={(e) => updateDay(idx, { activity: e.target.value })}>
                    {state.activities.map((a) => <option key={a.id} value={a.title}>{a.title}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 10.5, fontWeight: 700, color: '#6b7788' }}>TRANSPORT</label>
                  <select className="saas-select" value={d.transport} onChange={(e) => updateDay(idx, { transport: e.target.value })}>
                    <option>Private Transfer</option>
                    <option>Direct Flight + SUV</option>
                    <option>Scenic Rail</option>
                    <option>Ferry</option>
                    <option>Catamaran</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 10.5, fontWeight: 700, color: '#6b7788' }}>EST. COST / GUEST</label>
                  <input type="number" className="saas-input" value={d.estCost} onChange={(e) => updateDay(idx, { estCost: Math.max(0, Number(e.target.value)) })} />
                </div>
              </div>
            </div>
          ))}

          <button type="button" onClick={addDay} className="btn-secondary" style={{ alignSelf: 'flex-start' }}>
            <Plus size={15} /> Add Another Day
          </button>
        </div>

        {/* Sticky Cost Summary */}
        <aside className="saas-card saas-card-pad" style={{ position: 'sticky', top: 76 }}>
          <h2 className="font-display" style={{ fontSize: 22 }}>Cost Snapshot</h2>
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#617082' }}>Duration</span><strong>{days.length} Days</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#617082' }}>Cities</span><strong>{uniqueCities.length}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#617082' }}>Travellers</span><strong>{travelers}</strong></div>
            <div style={{ paddingTop: 10, borderTop: '1px solid rgba(26,42,63,0.08)', display: 'flex', justifyContent: 'space-between', fontSize: 18 }}>
              <strong>Estimated Total</strong>
              <strong style={{ color: '#1b3f6b' }}>{formatMoney(totalCost, state.currency)}</strong>
            </div>
          </div>
          <p style={{ fontSize: 12, color: '#6b7788', marginTop: 10 }}>
            Requesting a quote sends this route straight into the Admin CRM Enquiries queue.
          </p>
        </aside>
      </div>
    </div>
  );
};

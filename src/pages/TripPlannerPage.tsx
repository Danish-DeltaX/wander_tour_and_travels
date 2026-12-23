import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { formatMoney } from '../services/platformServices';
import { PlanningTabs } from '../components/PlanningTabs';

const STEP_LABELS = [
  'Destination',
  'Dates',
  'Travellers',
  'Preferences',
  'Budget',
  'Accommodation',
  'Activities',
  'Requirements',
  'Contact',
  'Review & Submit',
];

const PREFS = ['Relaxed Pace', 'Photography', 'Honeymoon', 'Local Food', 'Hidden Gems', 'Wellness', 'History & Art'];
const ACCOMMODATIONS = ['Cave Suite', 'Boutique Villa', 'Alpine Chalet', 'Heritage Ryokan', 'Beach Resort'];
const ACT_OPTIONS = ['Sunset Sailing', 'Cooking Class', 'Scenic Rail', 'Hot Air Balloon', 'Temple Walks', 'Guided Hikes', 'Spa Ritual'];

export const TripPlannerPage: React.FC = () => {
  const { state, createLeadFromPlanner } = useWander();
  const [params] = useSearchParams();
  const [step, setStep] = useState(1);
  const [destination, setDestination] = useState(params.get('dest') || 'Santorini');
  const [departDate, setDepartDate] = useState('2027-04-12');
  const [returnDate, setReturnDate] = useState('2027-04-19');
  const [travelers, setTravelers] = useState(2);
  const [prefs, setPrefs] = useState<string[]>(['Relaxed Pace', 'Local Food']);
  const [budget, setBudget] = useState(3800);
  const [accommodation, setAccommodation] = useState('Boutique Villa');
  const [activities, setActivities] = useState<string[]>(['Sunset Sailing', 'Cooking Class']);
  const [requirements, setRequirements] = useState('');
  const [name, setName] = useState('Clara Horizon');
  const [email, setEmail] = useState('clara@wandertravel.demo');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggle = (list: string[], val: string, setter: (v: string[]) => void) => {
    setter(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
  };

  const handleSubmit = () => {
    const lead = createLeadFromPlanner({
      customerName: name.trim() || 'Guest Explorer',
      customerEmail: email.trim() || 'guest@example.demo',
      source: 'Trip Planner',
      destination,
      travelDates: `${departDate} → ${returnDate}`,
      travelers,
      budget,
      preferences: [...prefs, ...activities.slice(0, 2)],
      accommodation,
      notes: requirements || `Submitted via 10-step planner. Activities: ${activities.join(', ')}.`,
    });
    setSubmittedRef(lead.id);
  };

  if (submittedRef) {
    return (
      <div className="page-wrap" style={{ maxWidth: 680 }}>
        <div className="saas-card saas-card-pad" style={{ textAlign: 'center', padding: '52px 28px' }}>
          <CheckCircle2 size={52} color="#1a6d41" style={{ margin: '0 auto' }} />
          <h1 className="font-display" style={{ fontSize: 32, marginTop: 14 }}>Trip Request Received!</h1>
          <p style={{ fontSize: 14.5, color: '#536174', marginTop: 8, lineHeight: 1.6 }}>
            Your custom <strong>{destination}</strong> brief ({travelers} travellers · {formatMoney(budget, state.currency)}) is now live as a <strong>New Lead</strong> inside the Admin CRM Pipeline.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22, flexWrap: 'wrap' }}>
            <Link to="/admin/leads" className="btn-primary">Open Admin CRM Pipeline</Link>
            <button type="button" onClick={() => { setSubmittedRef(null); setStep(1); }} className="btn-secondary">
              Plan Another Trip
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrap" style={{ maxWidth: 1020 }}>
      <PlanningTabs />
      <div className="page-hero-banner" style={{ minHeight: 158 }}>
        <img src="/images/cappadocia.jpg" alt="Cappadocia sunrise" className="banner-bg" />
        <div style={{ color: '#fff' }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.95rem, 3vw, 2.6rem)', lineHeight: 1.08 }}>
            Design Your Custom Journey
          </h1>
          <p style={{ fontSize: 14, opacity: 0.92, marginTop: 5 }}>
            Step {step} of 10 — {STEP_LABELS[step - 1]}
          </p>
        </div>
      </div>

      {/* Progress Pills */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 5, marginBottom: 22 }}>
        {STEP_LABELS.map((label, idx) => (
          <button
            key={label}
            type="button"
            title={label}
            onClick={() => setStep(idx + 1)}
            style={{
              height: 8,
              borderRadius: 99,
              background: idx + 1 <= step ? '#1b3f6b' : '#e0d9cc',
              cursor: 'pointer',
              border: 'none',
            }}
          />
        ))}
      </div>

      <div className="saas-card saas-card-pad" style={{ padding: '28px 30px' }}>
        {step === 1 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Where would you like to go?</h2>
            <div className="catalog-grid-3">
              {state.destinations.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDestination(d.name)}
                  style={{
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: destination === d.name ? '2.5px solid #1b3f6b' : '1px solid rgba(26,42,63,0.1)',
                    background: '#fff',
                    textAlign: 'left',
                    padding: 0,
                  }}
                >
                  <img src={d.cardImage} alt={d.name} style={{ width: '100%', height: 118, objectFit: 'cover', display: 'block' }} />
                  <div style={{ padding: '10px 12px' }}>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: '#6b7788' }}>{d.country}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Select Travel Dates</h2>
            <div className="catalog-grid-2">
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 5 }}>Departure Date</label>
                <input type="date" className="saas-input" value={departDate} onChange={(e) => setDepartDate(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 5 }}>Return Date</label>
                <input type="date" className="saas-input" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>How many travellers?</h2>
            <input type="range" min={1} max={12} value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} style={{ width: '100%' }} />
            <div style={{ fontSize: 32, fontWeight: 800, color: '#1b3f6b', marginTop: 10 }}>
              {travelers} {travelers === 1 ? 'Traveller' : 'Travellers'}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Travel Preferences</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
              {PREFS.map((p) => (
                <button key={p} type="button" onClick={() => toggle(prefs, p, setPrefs)} className={prefs.includes(p) ? 'btn-primary' : 'btn-secondary'}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Approximate Total Budget</h2>
            <input type="range" min={1200} max={12000} step={200} value={budget} onChange={(e) => setBudget(Number(e.target.value))} style={{ width: '100%' }} />
            <div style={{ fontSize: 34, fontWeight: 800, color: '#1b3f6b', marginTop: 10 }}>
              {formatMoney(budget, state.currency)}
            </div>
            <p style={{ fontSize: 13, color: '#6b7788', marginTop: 4 }}>Covers ground stays, guided tours & transfers for {travelers} guests.</p>
          </div>
        )}

        {step === 6 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Preferred Accommodation Style</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {ACCOMMODATIONS.map((a) => (
                <button key={a} type="button" onClick={() => setAccommodation(a)} className={accommodation === a ? 'btn-primary' : 'btn-secondary'}>
                  {a}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 7 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Must-Do Activities</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {ACT_OPTIONS.map((a) => (
                <button key={a} type="button" onClick={() => toggle(activities, a, setActivities)} className={activities.includes(a) ? 'btn-primary' : 'btn-secondary'}>
                  {a}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 8 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Special Requirements</h2>
            <textarea
              className="saas-textarea"
              rows={4}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Honeymoon surprise, dietary needs, accessibility, private photographer, extra nights..."
            />
          </div>
        )}

        {step === 9 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Where should we send your custom quote?</h2>
            <div className="catalog-grid-2">
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 5 }}>Full Name</label>
                <input className="saas-input" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#6b7788', display: 'block', marginBottom: 5 }}>Email</label>
                <input className="saas-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
          </div>
        )}

        {step === 10 && (
          <div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>Review Your Trip Brief</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              {[
                ['Destination', destination],
                ['Dates', `${departDate} → ${returnDate}`],
                ['Travellers', `${travelers} Guests`],
                ['Budget', formatMoney(budget, state.currency)],
                ['Accommodation', accommodation],
                ['Preferences', prefs.join(', ') || 'Flexible'],
                ['Activities', activities.join(', ') || 'Open'],
                ['Contact', `${name} · ${email}`],
              ].map(([k, v]) => (
                <div key={k} style={{ padding: 12, borderRadius: 12, background: '#f5f1e8' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>{k}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 28, paddingTop: 18, borderTop: '1px solid rgba(26,42,63,0.08)' }}>
          <button type="button" disabled={step === 1} onClick={() => setStep((s) => Math.max(1, s - 1))} className="btn-secondary" style={{ opacity: step === 1 ? 0.45 : 1 }}>
            <ArrowLeft size={15} /> Back
          </button>
          {step < 10 ? (
            <button type="button" onClick={() => setStep((s) => s + 1)} className="btn-primary">
              Continue <ArrowRight size={15} />
            </button>
          ) : (
            <button type="button" onClick={handleSubmit} className="btn-primary">
              Submit Trip Request
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GitCompareArrows, Send, Sparkles } from 'lucide-react';
import { useWander } from '../store/WanderStore';
import { formatMoney, runDemoAIAssistant } from '../services/platformServices';
import { PackageRecord } from '../types/platform';
import { PlanningTabs } from '../components/PlanningTabs';

interface Msg {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  packages?: PackageRecord[];
}

const PROMPTS = [
  'Suggest a romantic honeymoon in Santorini',
  'Family beach trip in Bali under $1300',
  'Cultural spring escape in Kyoto',
  'Swiss alpine adventure for 5 days',
];

export const AIAssistantPage: React.FC = () => {
  const { state, toggleCompare } = useWander();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'm0',
      sender: 'assistant',
      text: 'Welcome to the Wander Travel Concierge (Demo Engine). Ask about destinations, budgets, seasons, or travel styles — I’ll recommend live packages directly from our shared catalog.',
    },
  ]);
  const [summaryBudget, setSummaryBudget] = useState('$2,500–$3,800 for 2 guests');
  const [summaryDays, setSummaryDays] = useState('5–7 days recommended');

  const send = (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text) return;
    const res = runDemoAIAssistant(text, state.packages);
    setSummaryBudget(res.suggestedBudget);
    setSummaryDays(res.suggestedDays);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text },
      { id: `a-${Date.now() + 1}`, sender: 'assistant', text: res.reply, packages: res.matchedPackages },
    ]);
    setInput('');
  };

  return (
    <div className="page-wrap">
      <PlanningTabs />
      <div className="page-hero-banner" style={{ minHeight: 158 }}>
        <img src="/images/kyoto.jpg" alt="Kyoto cherry blossoms" className="banner-bg" />
        <div style={{ color: '#fff', maxWidth: 560 }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.95rem, 3vw, 2.55rem)', lineHeight: 1.08 }}>
            Travel Concierge
          </h1>
          <p style={{ fontSize: 14, opacity: 0.92, marginTop: 5 }}>
            Demo recommendation assistant matching your mood, budget & dates against our live catalog.
          </p>
        </div>
      </div>

      <div className="detail-split">
        <div className="saas-card" style={{ display: 'flex', flexDirection: 'column', height: '70vh', minHeight: 500, overflow: 'hidden' }}>
          <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {messages.map((m) => (
              <div key={m.id} style={{ alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%' }}>
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: 18,
                    background: m.sender === 'user' ? '#1b3f6b' : '#f2ede3',
                    color: m.sender === 'user' ? '#fff' : '#1a2a3f',
                    fontSize: 13.5,
                    lineHeight: 1.55,
                  }}
                >
                  {m.text}
                </div>
                {m.packages && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10, marginTop: 10 }}>
                    {m.packages.map((p) => (
                      <div key={p.id} style={{ background: '#fff', border: '1px solid rgba(26,42,63,0.1)', borderRadius: 14, overflow: 'hidden' }}>
                        <img src={p.image} alt={p.title} style={{ width: '100%', height: 100, objectFit: 'cover' }} />
                        <div style={{ padding: 10 }}>
                          <div style={{ fontWeight: 700, fontSize: 13 }}>{p.title}</div>
                          <div style={{ fontSize: 11.5, color: '#6b7788' }}>{p.durationLabel} · {formatMoney(p.price, state.currency)}</div>
                          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                            <Link to={`/packages/${p.slug}`} className="btn-primary btn-sm" style={{ flex: 1 }}>View</Link>
                            <button type="button" onClick={() => toggleCompare(p.id)} className="btn-secondary btn-sm"><GitCompareArrows size={12} /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(26,42,63,0.08)', background: '#faf7f1' }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              {PROMPTS.map((pr) => (
                <button key={pr} type="button" onClick={() => send(pr)} className="btn-secondary btn-sm" style={{ borderRadius: 999 }}>
                  {pr}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(); }} style={{ display: 'flex', gap: 8 }}>
              <input className="saas-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask for destinations, budgets, itineraries..." />
              <button type="submit" className="btn-primary"><Send size={15} /> Send</button>
            </form>
          </div>
        </div>

        {/* Live Trip Summary Panel */}
        <aside className="saas-card saas-card-pad" style={{ position: 'sticky', top: 76 }}>
          <h2 className="font-display" style={{ fontSize: 21 }}>Trip Summary</h2>
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5 }}>
            <div style={{ padding: 12, borderRadius: 12, background: '#f5f1e8' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>EST. BUDGET</div>
              <div style={{ fontWeight: 800, color: '#1b3f6b', marginTop: 2 }}>{summaryBudget}</div>
            </div>
            <div style={{ padding: 12, borderRadius: 12, background: '#f5f1e8' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#6b7788' }}>DURATION</div>
              <div style={{ fontWeight: 700, marginTop: 2 }}>{summaryDays}</div>
            </div>
            <Link to="/planner" className="btn-primary">Load into 10-Step Planner</Link>
            <Link to="/compare" className="btn-secondary">Compare Selected ({state.compareIds.length})</Link>
          </div>
        </aside>
      </div>
    </div>
  );
};

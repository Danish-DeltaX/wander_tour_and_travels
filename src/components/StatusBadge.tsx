import React from 'react';

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const s = status.toLowerCase();
  let cls = 'badge-slate';
  if (['confirmed', 'completed', 'paid (demo)', 'captured (demo)', 'approved', 'featured', 'active', 'resolved', 'converted', 'paid out', 'ready (demo)', 'published'].some((k) => s.includes(k))) {
    cls = 'badge-green';
  } else if (['awaiting', 'pending', 'requested', 'in progress', 'processing', 'negotiation', 'quotation', 'scheduled', 'open'].some((k) => s.includes(k))) {
    cls = 'badge-amber';
  } else if (['cancelled', 'refunded', 'rejected', 'lost', 'declined', 'paused', 'draft'].some((k) => s.includes(k))) {
    cls = s.includes('draft') || s.includes('paused') ? 'badge-slate' : 'badge-red';
  } else if (['new lead', 'contacted', 'qualified', 'saved', 'upcoming'].some((k) => s.includes(k))) {
    cls = 'badge-blue';
  }
  return <span className={`status-badge ${cls}`}>{status}</span>;
};

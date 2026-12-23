// Service abstraction layer ready to swap from Demo Store adapters to real REST / Prisma API endpoints.
import { CouponRecord, PackageRecord } from '../types/platform';

export function formatMoney(amountUsd: number, currency: 'USD' | 'EUR' | 'INR' = 'USD'): string {
  const rates = { USD: 1, EUR: 0.92, INR: 84 };
  const symbols = { USD: '$', EUR: '€', INR: '₹' };
  const converted = Math.round(amountUsd * rates[currency]);
  return `${symbols[currency]}${converted.toLocaleString()}`;
}

export function formatTemp(tempC: number, unit: 'C' | 'F'): string {
  return unit === 'C' ? `${tempC}°C` : `${Math.round((tempC * 9) / 5 + 32)}°F`;
}

export function validateCouponCode(
  code: string,
  subtotal: number,
  coupons: CouponRecord[],
): { valid: boolean; coupon?: CouponRecord; discount: number; message: string } {
  const clean = code.trim().toUpperCase();
  if (!clean) return { valid: false, discount: 0, message: 'Enter a promo code.' };
  const found = coupons.find((c) => c.code.toUpperCase() === clean && c.active);
  if (!found) return { valid: false, discount: 0, message: 'Code not recognized or inactive.' };
  if (subtotal < found.minOrder) {
    return {
      valid: false,
      discount: 0,
      message: `Minimum booking value $${found.minOrder.toLocaleString()} required.`,
    };
  }
  const discount =
    found.discountType === 'percent'
      ? Math.round((subtotal * found.value) / 100)
      : Math.min(found.value, subtotal);
  return {
    valid: true,
    coupon: found,
    discount,
    message: `Applied ${found.code} — saved $${discount.toLocaleString()}`,
  };
}

// Clearly-labelled deterministic Demo AI Concierge matching live shared catalog packages
export function runDemoAIAssistant(
  prompt: string,
  packages: PackageRecord[],
): { reply: string; matchedPackages: PackageRecord[]; suggestedBudget: string; suggestedDays: string } {
  const q = prompt.toLowerCase();
  const published = packages.filter((p) => p.published);

  const matched = published.filter((p) => {
    if (q.includes('santorini') || q.includes('greece') || q.includes('island')) {
      return p.destinationName.toLowerCase().includes('santorini');
    }
    if (q.includes('amalfi') || q.includes('italy') || q.includes('coast')) {
      return p.destinationName.toLowerCase().includes('amalfi');
    }
    if (q.includes('kyoto') || q.includes('japan') || q.includes('culture') || q.includes('blossom')) {
      return p.destinationName.toLowerCase().includes('kyoto') || p.travelStyle === 'Cultural';
    }
    if (q.includes('swiss') || q.includes('alps') || q.includes('mountain') || q.includes('interlaken')) {
      return p.destinationName.toLowerCase().includes('interlaken');
    }
    if (q.includes('bali') || q.includes('family') || q.includes('beach')) {
      return p.destinationName.toLowerCase().includes('bali') || p.category === 'Family Holidays';
    }
    if (q.includes('cappadocia') || q.includes('turkey') || q.includes('balloon')) {
      return p.destinationName.toLowerCase().includes('cappadocia');
    }
    if (q.includes('honeymoon') || q.includes('couple') || q.includes('romantic')) {
      return p.category === 'Honeymoon Packages' || p.travelStyle === 'Luxury';
    }
    if (q.includes('budget') || q.includes('cheap') || q.includes('under 1300')) {
      return p.price <= 1350;
    }
    if (q.includes('solo')) {
      return p.category === 'Solo Travel';
    }
    if (q.includes('adventure')) {
      return p.travelStyle === 'Adventure';
    }
    return false;
  });

  const finalMatches = (matched.length > 0 ? matched : published.slice(0, 3)).slice(0, 3);
  const avgPrice = Math.round(
    finalMatches.reduce((acc, p) => acc + p.price, 0) / Math.max(1, finalMatches.length),
  );
  const avgDays = Math.round(
    finalMatches.reduce((acc, p) => acc + p.days, 0) / Math.max(1, finalMatches.length),
  );

  const reply =
    matched.length > 0
      ? `Based on your request, I pulled ${finalMatches.length} live published package${finalMatches.length > 1 ? 's' : ''} from the Wander catalog. You can compare them side-by-side, inspect itineraries, or push any choice straight into the 10-step Trip Planner.`
      : `I didn’t see an exact keyword match, so here are our top-rated departures right now from the live catalog. Try asking for “honeymoon in Santorini”, “family Bali under $1300”, “Kyoto culture”, or “Swiss adventure”.`;

  return {
    reply,
    matchedPackages: finalMatches,
    suggestedBudget: `$${(avgPrice * 2).toLocaleString()} for 2 guests`,
    suggestedDays: `${avgDays} days recommended`,
  };
}

// Generates a clean printable HTML invoice/voucher preview download (Demo Document)
export function downloadDemoDocument(title: string, reference: string, details: Record<string, string>) {
  const rows = Object.entries(details)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#5a687a;font-weight:600;border-bottom:1px solid #ece6d9;">${k}</td><td style="padding:8px 12px;color:#1a2a3f;border-bottom:1px solid #ece6d9;">${v}</td></tr>`,
    )
    .join('');

  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title></head>
  <body style="font-family:system-ui,-apple-system,sans-serif;background:#f3efe6;padding:40px;color:#1a2a3f;">
    <div style="max-width:680px;margin:0 auto;background:#faf7f1;border:2px solid #fff;border-radius:20px;padding:36px;box-shadow:0 12px 30px rgba(0,0,0,.08);">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1b3f6b;padding-bottom:16px;">
        <div><h1 style="margin:0;color:#1b3f6b;">Wander Tours & Travels</h1><div style="font-size:12px;color:#6e7b8d;margin-top:4px;">DEMO ENVIRONMENT — SIMULATED TRAVEL DOCUMENT</div></div>
        <div style="text-align:right;font-weight:700;">${reference}</div>
      </div>
      <h2 style="margin-top:24px;">${title}</h2>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">${rows}</table>
      <p style="margin-top:28px;font-size:12px;color:#6e7b8d;">This document is generated locally in Demo Mode for client demonstration. No real financial transaction or airline/hotel inventory lock has occurred.</p>
    </div>
  </body></html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${reference}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

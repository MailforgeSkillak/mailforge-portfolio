// Reads public pricing pages + a free FX source and writes auto-prices.json.
// If a page cannot be parsed, the last good value is kept (ok:false, old date).
import fs from 'node:fs';
const FILE = 'auto-prices.json';
const prev = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const today = new Date().toISOString().slice(0, 10);
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36';
const get = async u => { const r = await fetch(u, { headers: { 'user-agent': UA } }); if (!r.ok) throw new Error(u + ' ' + r.status); return r.text(); };
const text = h => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const out = JSON.parse(JSON.stringify(prev));
const setPrice = (id, v, lo, hi) => { const p = out.plans.find(x => x.id === id); if (!p) return; if (Number.isFinite(v) && v >= lo && v <= hi) { p.price = v; p.date = today; p.ok = true; } else { p.ok = false; } };
// Brevo
try {
  const t = text(await get('https://www.brevo.com/pricing/'));
  const m = n => { const r = t.match(new RegExp(n + ':\\s*\\$\\s*(\\d+(?:\\.\\d+)?)\\s*per month')); return r ? +r[1] : NaN; };
  setPrice('bv1', m('Starter'), 3, 60); setPrice('bv2', m('Standard'), 5, 150); setPrice('bv3', m('Professional'), 100, 2000);
} catch (e) { console.log('brevo failed', e.message); ['bv1', 'bv2', 'bv3'].forEach(i => { const p = out.plans.find(x => x.id === i); if (p) p.ok = false; }); }
// Mailchimp
try {
  const t = text(await get('https://mailchimp.com/pricing/marketing/'));
  const std = t.match(/\$\s*(\d+)\s*\d\d\s*\/mo for 12 months/);
  const prem = t.match(/Recommends Premium[^$]*\$\s*(\d+)\s*\d\d\s*\/mo/);
  setPrice('mc1', std ? +std[1] : NaN, 5, 200); setPrice('mc2', prem ? +prem[1] : NaN, 100, 2000);
} catch (e) { console.log('mailchimp failed', e.message); ['mc1', 'mc2'].forEach(i => { const p = out.plans.find(x => x.id === i); if (p) p.ok = false; }); }
// GMass, Mailmeteor, MailerLite, Sendy
const soft = (id, fn) => { const p = out.plans.find(x => x.id === id); if (!p) return; try { const v = fn(); if (Number.isFinite(v) && v > 0 && v < 3000) { p.price = v; p.date = today; p.ok = true; } else p.ok = false; } catch (_) { p.ok = false; } };
const pageText = async u => { try { return text(await get(u)); } catch (e) { console.log('failed', u, e.message); return null; } };
{ const t = await pageText('https://www.gmass.co/pricing'); const g = n => { const r = t && t.match(new RegExp(n + '\\s*\\$\\s*(\\d+)\\s*\\.?(\\d\\d)?\\s*/ month Billed monthly')); return r ? +(r[1] + '.' + (r[2] || '00')) : NaN; }; soft('gm1', () => g('Standard')); soft('gm2', () => g('Premium')); soft('gm3', () => g('Professional')); }
{ const t = await pageText('https://www.mailmeteor.com/pricing'); const g = n => { const r = t && t.match(new RegExp(n + '[^$]{0,90}\\$\\s*(\\d+)\\s*\\.(\\d\\d)\\s*per user')); return r ? +(r[1] + '.' + r[2]) : NaN; }; soft('mm1', () => g('Starter')); soft('mm2', () => g('Premium')); soft('mm3', () => g('Professional')); }
{ const t = await pageText('https://www.mailerlite.com/pricing'); const g = n => { const r = t && t.match(new RegExp(n + ' plan \\(starting \\$(\\d+)/month\\)')); return r ? +r[1] : NaN; }; soft('ml1', () => g('Comfort')); soft('ml2', () => g('Power')); }
{ const t = await pageText('https://sendy.co'); soft('sd1', () => { const r = t && t.match(/Sendy software \$\s*(\d+)/); return r ? +r[1] : NaN; }); }
// FX (committed fallback value; the browser also reads the live rate directly)
try {
  const j = JSON.parse(await get('https://open.er-api.com/v6/latest/USD'));
  if (j.rates && j.rates.EGP > 10 && j.rates.EGP < 500) out.fx = { rate: +j.rates.EGP, date: today, source: 'ExchangeRate-API (open access, mid-market)', url: 'https://www.exchangerate-api.com' };
} catch (e) { console.log('fx failed', e.message); }
out.updated = today + ' ' + new Date().toISOString().slice(11, 16) + ' UTC';
fs.writeFileSync(FILE, JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out.plans.map(p => [p.id, p.price, p.ok])), out.fx.rate);

export const areas = {
  town: { name: 'Business, education and community', short: 'Community', color: '#d31f3a', ink: '#ffffff', say: 'Local firms, schools and neighbours, in one place you can actually follow.', list: [['Street party, Mill Lane', 'Event', 'Saturday 16 January. Four people still needed for tables.'], ['Reading volunteers', 'People', 'Two mornings a week at a primary school.'], ['Bookkeeper, evenings', 'Service', 'VAT returns and year-end accounts for sole traders.'], ['Beginners’ Spanish', 'Event', 'Ten Tuesdays at the library, from 19 January.'], ['New to the area', 'People', 'A monthly coffee for anyone who has just moved.']] },
  health: { name: 'Health, lifestyle and technology', short: 'Health', color: '#00705e', ink: '#ffffff', say: 'Appointments, habits and the gadgets that are meant to help with both.', list: [['Walk and talk', 'Event', 'Sundays at ten, flat route, dogs welcome.'], ['Tablet help at home', 'Service', 'Someone patient to set up video calls.'], ['Carers’ circle', 'People', 'For anyone looking after a parent or partner.'], ['Quit smoking group', 'People', 'Eight weeks, Thursday evenings, online or in the room.'], ['Eye tests, late opening', 'Service', 'Until eight on Wednesdays.']] },
  out: { name: 'Travel, shopping and local services', short: 'Travel and shops', color: '#ffb000', ink: '#16214a', say: 'Trips, deliveries and the plumber who turned up last time.', list: [['House sitter swap', 'People', 'Water my plants in May and I will feed your cat in June.'], ['Boiler service', 'Service', 'Book the yearly check before the first frost.'], ['Saturday market', 'Event', 'Twenty stalls, every week, by the station.'], ['Airport lift share', 'People', 'Split the fare with someone on the same flight.'], ['Shoe and bag repair', 'Service', 'Leave it in the morning, collect it after work.']] },
};
export const things = [
  { id: 'vat', t: 'VAT return', area: 'town', on: '2027-02-07', share: 'your bookkeeper', keep: 'Receipts and last year’s return' },
  { id: 'party', t: 'Street party', area: 'town', on: '2027-01-16', share: 'eleven neighbours', keep: 'The road closure letter' },
  { id: 'mum', t: 'Mum’s check-up', area: 'health', on: '2027-01-12', share: 'your sister', keep: 'Appointment letter and list of tablets' },
  { id: 'eyes', t: 'Eye test', area: 'health', on: '2027-02-24', share: 'nobody, it is yours', keep: 'Your prescription' },
  { id: 'passport', t: 'Passport renewal', area: 'out', on: '2027-03-03', share: 'whoever is travelling', keep: 'A scan of the old passport' },
  { id: 'boiler', t: 'Boiler service', area: 'out', on: '2027-01-28', share: 'your tenant', keep: 'The safety certificate' },
];
export const plan = (ids) => things.filter((x) => ids.includes(x.id)).sort((a, b) => (a.on < b.on ? -1 : 1));
export const near = (area, kind) => areas[area].list.filter((x) => !kind || x[1] === kind);
export const papers = [
  { id: 1, t: 'Passport', kind: 'Identity', ends: '2027-06-03', who: ['Anna'] },
  { id: 2, t: 'Will and executor letter', kind: 'Family', ends: '', who: ['Anna', 'Solicitor'] },
  { id: 3, t: 'Boiler safety certificate', kind: 'Home', ends: '2027-01-28', who: ['Tenant'] },
  { id: 4, t: 'Letter from HMRC, scanned by myUKpost', kind: 'Post', ends: '2027-01-31', who: [] },
];
export const people = ['Anna', 'Solicitor', 'Tenant'];
export const daysLeft = (d, today) => Math.round((Date.parse(d) - Date.parse(today)) / 864e5);
export const toggle = (list, name) => (list.includes(name) ? list.filter((x) => x !== name) : [...list, name]);
// Prices from myukpost.com/prices: £20 a month, £1.95 a letter, £1 a page scanned
export const post = (letters, pages) => { const n = (v) => Math.max(0, Math.min(500, Math.floor(+v) || 0)); const l = n(letters), p = n(pages); return { letters: l, pages: p, total: Math.round((20 + l * 1.95 + p * 1) * 100) / 100 }; };
const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

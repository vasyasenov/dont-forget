// Sample people, groups and dates
export const eras = {
  past: ['1962', 'Rose plants an apple tree with her dad. The photo sat in a shoebox. Now it is in her vault.'],
  present: ['2026', 'Rose records her will under the same tree. She says what should happen, and why.'],
  eternity: ['2061', 'Her great-grandchildren hear the story from Rose herself.'],
};
export const pillars = [
  ['Video wills', 'Say it in your own words. We write it down, you sign the paper with two witnesses, and both go into the vault.', '#will', 'See how a video will works', '#6a2bd9'],
  ['Eternal social media', 'Photos, stories and the accounts you already have, on a family page that stays open.', '#family', 'Visit a family page', '#b5329b'],
  ['LostDoc Vault', 'Policies, deeds, old film, the letter nobody can ever find. You choose who opens each one, and when.', '#vault', 'Look inside the vault', '#d42a4e'],
];
export const areas = {
  town: { name: 'Business, Education and Community', say: 'Schools, shops and streets, remembered by the people who were there.', color: '#6a2bd9', list: [['Mill Lane School, class of 1974', 'Place', 'Forty years of photos, and still arguing about the football.'], ['Harbour Street bakery', 'Business', 'Three generations behind one counter. Recipes included.'], ['Allotment society', 'Club', 'Minutes, prize marrows and who planted the pear trees.'], ['The old picture house', 'Place', 'Tickets, posters and first dates.'], ['Rope works apprentices', 'Business', 'What the job was like, told by the last ones to learn it.']] },
  health: { name: 'Health, Lifestyle and Technology', say: 'The people who kept us well, and the things we did with the time.', color: '#a02888', list: [['Carers’ circle', 'Club', 'For anyone looking after a parent or partner.'], ['Sea swimmers, all year', 'Club', 'Every cold morning since 1988.'], ['The village surgery', 'Place', 'Doctors, nurses and the famous waiting room.'], ['Home computer club', 'Club', 'Programs typed in by hand, saved from old tapes.'], ['The corner chemist', 'Business', 'Knew every family by name.']] },
  out: { name: 'Travel, Shopping and Local Services', say: 'Holidays, market days and the garage that always fixed it.', color: '#c4264a', list: [['Night train travellers', 'Club', 'Diaries, tickets and timetables.'], ['Saturday market', 'Place', 'Fifty years of stalls, one square.'], ['Family garage', 'Business', 'Every car we ever kept going.'], ['Campsite regulars', 'Place', 'Same pitch, same fortnight, every August.'], ['Shoe repairs since 1961', 'Business', 'The shop, the tools and the stories.']] },
};
export const near = (area, kind) => areas[area].list.filter((x) => !kind || x[1] === kind);
// Video will: the paper is only ready for the vault when it is read, signed and witnessed twice
export const freshWill = () => ({ recorded: false, read: false, signed: false, witnesses: [false, false], stored: false });
export const next = (w) => (!w.recorded ? 'record' : !w.read ? 'read' : !w.signed || w.witnesses.some((x) => !x) ? 'sign' : !w.stored ? 'store' : 'done');
export const act = (w, what, i = 0) => { const n = next(w); if (what === 'record' && n === 'record') return { ...w, recorded: true }; if (what === 'read' && n === 'read') return { ...w, read: true }; if (what === 'sign' && n === 'sign') return { ...w, signed: true }; if (what === 'witness' && n === 'sign' && w.signed) return { ...w, witnesses: w.witnesses.map((x, j) => x || j === i) }; if (what === 'store' && n === 'store') return { ...w, stored: true }; return w; };
// Family page: each post has a level, each visitor sees up to their own
export const levels = ['Only me', 'Family', 'Groups', 'Everyone'];
export const viewers = { Rose: 0, Family: 1, 'Group member': 2, Anyone: 3 };
export const posts = [
  { id: 1, when: 'December 2026', kind: 'video', t: 'Why the house goes to Anna', s: 'Part of my video will. Four minutes.', level: 0 },
  { id: 2, when: 'August 2019', kind: 'photo', t: 'Two hundred apples', s: 'One tree, one ladder, one very sore back.', level: 1 },
  { id: 3, when: 'March 1998', kind: 'voice', t: 'Mum’s pastry, in her voice', s: 'Recorded on the kitchen tape player. Cold butter, colder hands.', level: 3 },
  { id: 4, when: 'June 1974', kind: 'group', t: 'Last day at Mill Lane School', s: 'Shared with the class of 1974.', level: 2 },
  { id: 5, when: 'April 1962', kind: 'photo', t: 'The day we planted it', s: 'Dad dug. I held the tree.', level: 3 },
];
export const seen = (list, viewer) => list.filter((p) => p.level >= viewers[viewer]);
export const items = [
  { id: 1, t: 'Will, signed and witnessed', kind: 'sign', who: 'Anna', when: 'after' },
  { id: 2, t: 'Life insurance policy', kind: 'vault', who: 'Anna', when: 'after' },
  { id: 3, t: 'Wedding film, scanned from Super 8', kind: 'video', who: 'Family', when: 'now' },
  { id: 4, t: 'Letter from the council, sent by myUKpost', kind: 'letter', who: 'Nobody', when: 'now' },
];
export const people = ['Nobody', 'Anna', 'Family', 'Solicitor'];
export const access = (x) => (x.who === 'Nobody' ? 'Only Rose can open this' : `${x.who} can open this ${x.when === 'now' ? 'now' : 'after Rose has passed'}`);
// Prices from myukpost.com/prices: £20 a month, £1.95 a letter, £1 a page scanned
export const post = (letters, pages) => { const n = (v) => Math.max(0, Math.min(500, Math.floor(+v) || 0)); const l = n(letters), p = n(pages); return { letters: l, pages: p, total: Math.round((20 + l * 1.95 + p * 1) * 100) / 100 }; };
const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

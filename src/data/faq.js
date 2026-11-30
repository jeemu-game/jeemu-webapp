// Questions people ask. On the site they're burnt into blocks on the table (the questions are in the renders: change
// the answers freely, the questions only with a new render).
import { EDITIONS, END_DATE, SHIP_DATE } from './offer';

const { smart, premium, founders } = EDITIONS;
export const FAQS = [
  { q: 'What is Jeemu?', a: 'A tower game with an NFC chip in every wooden block. Pull a block, tap it, and your question or dare pops up. Same blocks, endless games.' },
  { q: 'Do I need my phone while playing?', a: `Not with ${premium.name}: the walnut base has its own 3.5" touch screen, so play is 100% phone-free. With ${smart.name}, your phone is the screen: tap a block on it in the Jeemu app.` },
  { q: 'Can I make my own games?', a: 'Yes. Every edition works with the Jeemu app: make your own questions, rules and dares, then play them on your blocks. The base stores up to 50 games and plays them offline.' },
  { q: 'When does it launch, and what does it cost?', a: `We're live on Kickstarter until ${END_DATE}, at early-bird prices: ${smart.name} ${smart.price} (the blocks; your phone is the screen), ${premium.name} ${premium.price} (adds the walnut base with its touch screen) and the ${founders.name} ${founders.price} (only ${founders.limit}, gold-engraved and numbered, with a velvet bag). Shipping starts ${SHIP_DATE}.` },
  { q: 'Do you ship worldwide?', a: 'Yes, we ship worldwide.' },
  { q: 'What do early-bird backers get?', a: `Up to $10 off: ${smart.price} instead of ${smart.full}, ${premium.price} instead of ${premium.full}. And every stretch goal we hit goes in every backer's box: a premium bag at 500 backers, Wild Cards at 1,000, LEDs in the base at 1,500.` },
  { q: 'What are the blocks like?', a: '45 solid wooden blocks, 75 × 25 × 15 mm, laser-engraved, each with an NFC chip sealed inside. In the box: the Jeemu console, 45 NFC blocks, a 1 m braided USB-C cable and a quick start guide.' }
];

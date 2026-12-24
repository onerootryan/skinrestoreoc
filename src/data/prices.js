// Prices and appointment lengths, copied from Square (checked Dec 24, 2026).
// Square is the source of truth: when Demi changes a price or length there,
// change it here too. Key = treatment page slug.
//   price: dollars. Leave it out when Square lists the price as variable.
//   from:  true when the treatment has several versions at different prices.
//   other: further versions or add-ons to list under the main price.
export const prices = {
  'signature-facial': { price: 250, minutes: 75 },
  diamondglow: {
    price: 175, minutes: 60,
    other: [{ name: 'DiamondGlow + BREEZE Signature Facial', price: 250, minutes: 75 }],
  },
  'oxygen-facial': {
    price: 250, minutes: 75,
    other: [{ name: 'DiamondGlow + BREEZE Signature Facial', price: 250, minutes: 75 }],
  },
  'rf-skin-tightening': { minutes: 70 },
  'cryo-facial': { price: 225, minutes: 65 },
  dermaplaning: {
    price: 140, minutes: 60,
    other: [{ name: 'As an add-on to another facial', price: 50, minutes: 15 }],
  },
  'chemical-peels': { price: 150, from: true },
  microchanneling: {
    price: 175, minutes: 60,
    other: [{ name: 'Micro-Channeling with Infusion', price: 325, minutes: 75 }],
  },
  'teen-facial': { minutes: 75 },
  'back-facial': { price: 150, minutes: 30 }, // no page of its own; listed on /facials
  biorepeel: { price: 275, minutes: 90 },
};

// "$175 · 60 minutes", "From $150", "Price varies · 70 minutes"
export function priceLine(p) {
  if (!p) return '';
  const amount = p.price ? `${p.from ? 'From ' : ''}$${p.price}` : 'Price varies';
  return p.minutes ? `${amount} · ${p.minutes} minutes` : amount;
}

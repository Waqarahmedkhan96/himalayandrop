// Bundles: sets of Himalayan Drop products at a lower combined price.
//
// HOW TO SELL THEM IN SHOPIFY
// Create each bundle as its own product with the same handle (for example with
// the free Shopify Bundles app). Once Shopify is connected, the bundles page
// reads the real price, stock and variant from Shopify by handle, so Buy now
// and Add to cart put the bundle straight into the Shopify cart.
//
// Prices here are PLACEHOLDERS for the design, like the product prices.
// Names and tags describe the products, not health effects (EU rules).

import { demoProducts } from './products';

const price = (handle) => demoProducts.find((p) => p.handle === handle)?.amount || 0;

const RAW = [
  {
    handle: 'bundle-summit-set',
    image: '/images/bundles/summit-set.webp',
    items: ['shilajit-silver-resin', 'shilajit-gummies', 'shilajit-drops'],
    amount: 769,
    featured: true,
    en: { name: 'The Nordlys Stack', tagline: 'Skardu Resin + Gummies + Drops', badge: 'Best value', tags: ['Skardu Resin', 'Gummies', 'Drops'], text: 'Premium Skardu resin for slow mornings, strawberry gummies for the day and elderberry drops for your tea.' },
    da: { name: 'The Nordlys Stack', tagline: 'Skardu Resin + Vingummi + Dråber', badge: 'Bedste værdi', tags: ['Skardu Resin', 'Vingummi', 'Dråber'], text: 'Premium Skardu resin til rolige morgener, vingummi med jordbær til dagen og dråber med hyldebær til din te.' },
  },
  {
    handle: 'bundle-daily-ritual',
    image: '/images/bundles/daily-ritual.webp',
    items: ['shilajit-drops', 'shilajit-capsules', 'shilajit-gummies'],
    amount: 679,
    en: { name: 'The Hygge Duo', tagline: 'Drops + Capsules + Gummies', badge: 'Most popular', tags: ['Drops', 'Capsules', 'Gummies'], text: 'Three ready-to-take formats, so the ritual fits home, work and travel.' },
    da: { name: 'The Hygge Duo', tagline: 'Dråber + Kapsler + Vingummi', badge: 'Mest populær', tags: ['Dråber', 'Kapsler', 'Vingummi'], text: 'Tre former, der er klar til brug, så ritualet passer til hjemmet, arbejdet og rejsen.' },
  },
  {
    handle: 'bundle-ritual-duo',
    image: '/images/bundles/ritual-duo.webp',
    items: ['shilajit-gummies', 'shilajit-drops'],
    amount: 479,
    en: { name: 'The Skål Duo', tagline: 'Gummies + Drops', tags: ['Gummies', 'Drops'], text: 'Strawberry gummies and elderberry drops: two easy formats that need no preparation.' },
    da: { name: 'The Skål Duo', tagline: 'Vingummi + Dråber', tags: ['Vingummi', 'Dråber'], text: 'Vingummi med jordbær og dråber med hyldebær: to nemme former uden forberedelse.' },
  },
  {
    handle: 'bundle-complete-collection',
    image: '/images/bundles/viking-box.webp',
    photo: true,
    items: ['shilajit-gold-resin', 'shilajit-drops', 'shilajit-gummies', 'shilajit-capsules'],
    amount: 950,
    en: { name: 'The Viking Stack', tagline: 'Himalayan Shilajit + Drops + Gummies + Capsules', badge: 'Biggest set', tags: ['Himalayan Shilajit', 'Drops', 'Gummies', 'Capsules'], text: 'Himalayan Shilajit resin with drops, gummies and capsules: every format in one order.' },
    da: { name: 'The Viking Stack', tagline: 'Himalaya-shilajit + Dråber + Vingummi + Kapsler', badge: 'Største sæt', tags: ['Himalaya-shilajit', 'Dråber', 'Vingummi', 'Kapsler'], text: 'Himalaya-shilajit resin med dråber, vingummi og kapsler: alle former i én ordre.' },
  },
];

export function getDemoBundles(lang = 'en') {
  return RAW.map((b) => {
    const compare = b.items.reduce((s, h) => s + price(h), 0);
    return {
      handle: b.handle,
      image: b.image,
      photo: !!b.photo,
      items: b.items,
      featured: !!b.featured,
      amount: b.amount,
      compareAt: compare,
      currency: 'DKK',
      savePct: Math.round((1 - b.amount / compare) * 100),
      variantId: null,
      available: false,
      ...(b[lang] || b.en),
      name: (b[lang] || b.en).name,
    };
  });
}

export const maxSaving = () => Math.max(...getDemoBundles().map((b) => b.savePct));

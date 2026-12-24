// Single source of truth. Change it here, it changes everywhere — including schema.

export const business = {
  name: 'Skin Restore',
  legalName: 'Skin Restore',
  practitioner: 'Demi Broughton',
  tagline: 'Being comfortable in your own skin',
  credential: 'Licensed Esthetician',
  licenseNumber: 'Z91680',
  licenseBoard: 'California Board of Barbering and Cosmetology',
  yearsExperience: '17',
  founded: '2020',
  phone: '(949) 545-7919',
  phoneHref: 'tel:+19495457919',
  email: '', // TODO: add if you want it public
  street: '312 Avenida de la Estrella',
  city: 'San Clemente',
  region: 'CA',
  postal: '92672',
  country: 'US',
  // From the map pin in your Square booking profile
  lat: 33.429081,
  lng: -117.6136729,
  priceRange: '$$$',
  areasServed: [
    'San Clemente',
    'Dana Point',
    'San Juan Capistrano',
    'Laguna Niguel',
    'Orange County',
  ],
  // Standalone Square Appointments booking flow — lives on Square's domain,
  // so it keeps working after skinrestoreoc.com moves to Netlify.
  bookingUrl: 'https://book.squareup.com/appointments/iqeoshu0dfmonc/location/LRDN4QX13C2V0/services',
  // Square service each Book button opens, so a visitor lands on the treatment
  // they were reading about instead of the full menu. Key = treatment page slug
  // (plus signature-facial, which has no page of its own). Value = the ID at the
  // end of that service's URL on the booking page. If a service is hidden or
  // removed in Square, Square falls back to the full menu. Chemical peels are left
  // out on purpose: there are several peels, so that page opens the full menu.
  bookingServices: {
    consultation: 'ZIA4HGT6RBRIQ6FSR2P53SWE', // free 30 minutes, new clients; online since Dec 22, 2026
    'signature-facial': 'U36PP45XEHVXDJZKOXF63FCS', // DiamondGlow + BREEZE Signature Facial
    diamondglow: 'HL5HBVEDDTE56N4P7Z7NY4KS',
    'oxygen-facial': 'O2D6GIGEK46YYSFX5U5DHHUD',
    'rf-skin-tightening': 'UZ33PCJ5LCFZLYKCFKSAUKS6',
    'cryo-facial': 'QE7LFDLZYGVSXAQRO5TXOZGY',
    dermaplaning: '25RPJWM6IHDTYNS6FO7M3LSG',
    microchanneling: 'UDASUT3HNDB2JKOW4WCBLOAS',
    'teen-facial': 'JOVO2EGI3BRI5BEZABA5IWVP',
    'back-facial': 'I3BW3K23OKAQXZB34OOJOTMG',
    biorepeel: '2X7RPJ5SNNS6V7Q55XTYL7PP',
  },
  // Matches the cancellation settings in Square (card required since Dec 22, 2026).
  // Applies to every online booking, including the free consultation.
  bookingPolicy: "A card is required to book online. It is not charged when you book. A $50 fee may apply to missed appointments and to cancellations or changes made with less than 48 hours' notice.",
  // Turns on the Shop link in the nav, the footer, and the homepage product
  // section, all at once. Switched on Nov 13, 2026, ahead of the Skin Restore Rx
  // launch on Nov 15 (Ryan's call: visitors see the coming-soon page until the
  // Online Store password comes off).
  shopLive: true,
  shopUrl: 'https://www.skinrestorerx.com/?utm_source=skinrestoreoc&utm_medium=referral',
  // Deep links for the homepage product section: each goes straight to the
  // matching Skin Restore RX page. No prices on this site — RX shows them.
  shopLinks: {
    concerns: [
      { label: 'Barrier repair', path: '/collections/barrier-repair' },
      { label: 'Breakouts & congestion', path: '/collections/acne' },
      { label: 'Uneven tone', path: '/collections/hyperpigmentation' },
      { label: 'Sensitivity', path: '/collections/sensitive-skin' },
      { label: 'Mature skin', path: '/collections/mature-skin' },
      { label: 'Post-procedure', path: '/collections/post-procedure' },
    ],
    brands: [
      { label: 'iS Clinical', path: '/collections/is-clinical' },
      { label: 'Face Reality', path: '/collections/face-reality' },
      { label: 'Hydrinity', path: '/collections/hydrinity' },
      { label: 'CO2Lift', path: '/collections/co2lift' },
      { label: 'GlyMed Plus', path: '/collections/glymed-plus' },
      { label: 'SIV', path: '/collections/siv' },
      { label: 'Ecologica', path: '/collections/ecologica' },
    ],
  },
  // Identifiable people appear on the site.
  //   Chemical Peels — a client; written consent confirmed by Demi, 22 Sep 2026.
  //   Teen Facial — licensed stock; model release covers use (confirmed 24 Sep 2026).
  //   All other treatment photos are manufacturer/licensed material.
  clientPhotoConsent: true,

  // Google Ads conversion tracking (the spa's account, 857-641-3313 — never the
  // Skin Restore Rx account). Leave id blank and nothing loads. Once the account
  // is active, create two conversion actions in Google Ads and paste them here:
  //   id:        'AW-XXXXXXXXXX' (the account's tag ID)
  //   bookLabel: label of the "Book button click" conversion
  //   callLabel: label of the "Phone number click" conversion
  // Booking happens on Square's site, so the Book click is the conversion.
  googleAds: { id: 'AW-16544075583', bookLabel: '17oYCPDFzbQdEL-e6tA9', callLabel: 'QzhkCOjAzbQdEL-e6tA9' },

  // Google Analytics 4 (the spa's own property, not Skin Restore Rx). Leave blank
  // and GA4 doesn't load. Paste the web stream's Measurement ID ('G-XXXXXXXXXX')
  // and every page starts sending these events, alongside the Ads conversions:
  //   book_click     a click on any Book button or /book link (Square Appointments)
  //   phone_click    a click on the phone number (tel: link)
  //   generate_lead  a sent contact form
  // Mark book_click, phone_click and generate_lead as key events in GA4 (Admin →
  // Events) so they show as conversions in reports.
  ga4Id: 'G-JF28169H9N', // GA4 account "Skin Restore" 421204575, property 570538603

  // Meta (Facebook/Instagram) pixel for the spa's own ad account, never the
  // Skin Restore Rx pixel. Leave blank and the pixel doesn't load. Paste the
  // spa pixel's numeric ID and every page sends PageView plus these events:
  //   Lead     a click on any Book button or /book link (Square Appointments);
  //            a click, not a confirmed booking, so not Schedule or Purchase
  //   Contact  a click on the phone number (content_name phone_click) or a
  //            sent contact form (content_name contact_form)
  metaPixelId: '',

  appointmentOnly: true,
  hoursNote: 'By appointment only',
  hours: [
    { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], open: '09:00', close: '18:00' },
  ],
  hoursDisplay: 'Tuesday – Saturday, 9am – 6pm',
  saturdayNote: 'Saturdays by phone only',
  hoursFull: 'By appointment only · Tuesday – Saturday, 9am – 6pm · Saturdays by phone only',
  social: {
    google: '', // TODO: Google Business Profile URL
    instagram: 'https://www.instagram.com/skinrestoreoc/',
    facebook: 'https://www.facebook.com/skinrestoreoc/',
    yelp: '',
  },
};

export const siteUrl = 'https://www.skinrestoreoc.com';

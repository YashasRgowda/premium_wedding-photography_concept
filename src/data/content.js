// =====================================================================
//  ALL EDITABLE CONTENT LIVES HERE.
//  Change brand name, photos, prices, couples, FAQs, booked dates, etc.
//  in this one file — the rest of the site reads from it.
// =====================================================================

export const brand = {
  name: "VÉRA",
  tagline: "Weddings, kept as they felt",
  email: "hello@vera.studio",
  phone: "+1 000 000 0000",
  phoneHref: "tel:+10000000000",
  studioLine1: "Based in your city",
  studioLine2: "Available worldwide",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Pinterest", href: "#" },
    { label: "Vimeo", href: "#" },
  ],
};

export const hero = {
  availability: "Now booking 2026 & 2027",
  // Two short lines. The 2nd line renders in italic.
  lineOne: "Kept",
  lineTwo: "forever.",
  // Full-screen fallback photo. To use a film instead, set videoSrc below.
  photo:
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000&auto=format&fit=crop",
  videoSrc: "/hero2.mp4",
};

export const stats = [
  { value: "180+", label: "weddings" },
  { value: "14", label: "countries" },
  { value: "2014", label: "photographing love since", before: true },
  { text: "Featured in Vogue Weddings" },
];

export const filterLine =
  "For couples who care less about looking perfect — and more about *feeling it all again,* years from now.";

export const stories = [
  { names: "Aria & Daniel", place: "Lake Como · Italy", size: "m1",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop" },
  { names: "Noor & Zayd", place: "Udaipur · India", size: "m2",
    img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop" },
  { names: "Sofia & Luca", place: "Tuscany · Italy", size: "m3",
    img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1000&auto=format&fit=crop" },
  { names: "Camille & Théo", place: "Paris · France", size: "m4",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop" },
  { names: "Hana & Kenji", place: "Kyoto · Japan", size: "m5",
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1000&auto=format&fit=crop" },
  { names: "Maya & Arjun", place: "Santorini · Greece", size: "m6",
    img: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?q=80&w=1200&auto=format&fit=crop" },
  { names: "Elena & Tom", place: "Provence · France", size: "m7",
    img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1600&auto=format&fit=crop" },
  { names: "Isla & Mateo", place: "Mallorca · Spain", size: "m8",
    img: "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?q=80&w=1600&auto=format&fit=crop" },
  { names: "Priya & James", place: "Goa · India", size: "m9",
    img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1600&auto=format&fit=crop" },
];

export const steps = [
  { no: "01", title: "Enquiry", body: "You tell us your date and where the celebration will be. We reply within two days with availability and a tailored proposal." },
  { no: "02", title: "The plan", body: "A call over coffee. We learn your story, map the day's light and moments, and quietly plan so nothing feels rushed." },
  { no: "03", title: "The day", body: "We move softly and unseen. You forget the camera is there — and we catch the real thing as it happens." },
  { no: "04", title: "The heirloom", body: "A private gallery in weeks, a film to keep, and a hand-bound album printed to last for generations." },
];

// Used by BOTH the Investment section and the Booking system (step 2).
export const collections = [
  { id: "essential", name: "Essential", price: "$6,500", popular: false,
    includes: ["8 hours of coverage", "One photographer", "Private edited gallery"] },
  { id: "signature", name: "Signature", price: "$9,500", popular: true,
    includes: ["10 hours of coverage", "Two photographers", "Gallery + 10×10 album"] },
  { id: "atelier", name: "Atelier", price: "$14,000+", popular: false,
    includes: ["Full-day coverage", "Two photographers + film", "Heirloom album + worldwide travel"] },
];

export const investment = {
  heading: "Considered, *never rushed.*",
  price: "Weddings begin at $6,500.",
  body: "We take a limited number of weddings each year so every couple has our full attention. Most couples invest between $6,500 and $14,000 depending on hours, film, and album.",
};

export const about = {
  portrait:
    "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=900&auto=format&fit=crop",
  heading: "I photograph the way I'd want my own day *remembered.*",
  body: "Hi, I'm — the eyes behind VÉRA. For over a decade I've followed couples from quiet first looks to the last dance, in fourteen countries and counting. I don't pose or interrupt. I wait, I watch, and I keep the moments you'll want to feel again — the glance, the tears, the laugh nobody saw coming.",
  signature: "— with love, your name",
};

export const review = {
  quote: "VÉRA didn't just photograph our wedding — they *remembered it for us.* Every frame feels like the moment itself, not a picture of it.",
  by: "Aria & Daniel — married in Lake Como",
};

export const press = ["Vogue Weddings", "Brides", "Harper's Bazaar", "Martha Stewart Weddings", "Junebug"];

export const faqs = [
  { q: "Do you travel for destination weddings?", a: "Always — about half of our weddings are abroad. Travel is arranged simply and added to your proposal, with no surprise costs. Tell us where, and we'll be there." },
  { q: "How many photos do we receive?", a: "A full day is usually 500–700 finished images — carefully chosen and hand-edited, not every frame we took. We believe in a gallery you'll actually want to look through, not one you have to wade through." },
  { q: "When do we get our gallery?", a: "A small sneak peek within a week, and your full private gallery within four weeks. Albums and films follow once you've chosen your favourites." },
  { q: "What happens if it rains — or something goes wrong?", a: "We've shot through storms, heatwaves and power cuts. We carry full backup gear, dual memory cards, and we're insured. Rain often makes the most beautiful frames — trust us on that." },
  { q: "How do we book, and what's the deposit?", a: "A signed agreement and a 30% deposit hold your date; the balance is due before the wedding. We only take a limited number of dates each year, so earlier is safer." },
];

export const guide = {
  heading: "The Investment & *Planning Guide*",
  body: "Full packages, what's included, and our honest advice on planning a wedding worth remembering. Sent straight to your inbox.",
};

// ---- BOOKING SYSTEM ----
// Dates already taken (YYYY-MM-DD). The calendar shows these as unavailable.
export const bookedDates = [
  "2026-09-12", "2026-09-19", "2026-10-03", "2026-10-17",
  "2026-06-20", "2026-07-04", "2026-08-15", "2027-05-22",
];

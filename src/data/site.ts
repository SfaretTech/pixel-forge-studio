import redDeepArt from "@/assets/game-red-deep.jpg";
import streetLeagueArt from "@/assets/game-street-league.jpg";
import rumbleArt from "@/assets/game-rumble.jpg";
import loungeArt from "@/assets/hero-lounge.jpg";

export const images = {
  lounge: loungeArt,
  redDeep: redDeepArt,
  streetLeague: streetLeagueArt,
  rumble: rumbleArt,
};

export type GameStatus = "In development" | "Prototype" | "Concept";

export interface Game {
  slug: string;
  title: string;
  genre: string;
  status: GameStatus;
  tagline: string;
  description: string;
  image: string;
  players: string;
  platforms: string;
}

export const games: Game[] = [
  {
    slug: "red-deep",
    title: "Red Deep",
    genre: "Street Racing",
    status: "In development",
    tagline: "Own the rain-slicked streets.",
    description:
      "Our flagship original title: high-speed street racing through neon-lit Nigerian cityscapes at night. Deep drift mechanics, crew rivalries and a soundtrack built for redline.",
    image: redDeepArt,
    players: "1–8 players",
    platforms: "Gaming centers first · PC & console planned",
  },
  {
    slug: "street-league",
    title: "Street League",
    genre: "Football & Sports",
    status: "Concept",
    tagline: "Neighbourhood football with arcade fire.",
    description:
      "Fast, physical 5-a-side football born on dusty African pitches. Skill moves, street rules and local pride — designed for four players arguing around one screen.",
    image: streetLeagueArt,
    players: "1–4 players",
    platforms: "Gaming centers first",
  },
  {
    slug: "rumble-arena",
    title: "Rumble Arena",
    genre: "Local Multiplayer Party",
    status: "Prototype",
    tagline: "Four controllers. Zero friendships spared.",
    description:
      "A couch-party brawler where teams collide across chaotic arenas. Easy to pick up in ten seconds, impossible to put down — the perfect tournament night game.",
    image: rumbleArt,
    players: "2–4 players",
    platforms: "Gaming centers first",
  },
];

export const sessionSteps = [
  {
    step: "01",
    title: "Choose a station",
    text: "Pick an open PlayStation station — solo, duo or full squad setup.",
  },
  {
    step: "02",
    title: "Pick your time",
    text: "Choose a session length and see the exact price before you commit.",
  },
  {
    step: "03",
    title: "Pay & activate",
    text: "Our staff confirms payment and your session starts on the spot.",
  },
  {
    step: "04",
    title: "Game on",
    text: "The system logs your station, start time and end time automatically.",
  },
  {
    step: "05",
    title: "Time-out warning",
    text: "You get an on-screen heads-up before your time runs out. No surprises.",
  },
  {
    step: "06",
    title: "End or extend",
    text: "Wrap up, or top up and keep playing — extensions take seconds.",
  },
];

export const centerFeatures = [
  {
    title: "PS4 & PS5 stations",
    text: "Compatible PlayStation consoles matched to each game, with a full library of licensed titles.",
  },
  {
    title: "Big, beautiful screens",
    text: "High-definition displays tuned for split-screen, racing and tournament play.",
  },
  {
    title: "Built for groups",
    text: "Comfortable seating, multiple controllers and layouts made for squad nights.",
  },
  {
    title: "Power-protected",
    text: "Surge protection and backup power so a grid flicker never ends your session.",
  },
  {
    title: "Clean & supervised",
    text: "Regularly sanitised controllers, trained staff and clear, fair house rules.",
  },
  {
    title: "Transparent timing",
    text: "Every session is timed and logged by our own studio software — down to the minute.",
  },
];

export const pricing = [
  {
    name: "Pay & Play",
    price: "₦1,000",
    unit: "per hour",
    text: "One station, any available game. Walk in, pay and play.",
    perks: ["PS4 & PS5 stations", "1–2 players", "No sign-up needed"],
    featured: false,
  },
  {
    name: "3-Hour Block",
    price: "₦2,700",
    unit: "one session",
    text: "Longer runs for story games, ranked grinding or match practice.",
    perks: ["Save ₦300 vs hourly", "Extend on the spot", "Same great stations"],
    featured: false,
  },
  {
    name: "Squad Hour",
    price: "₦3,500",
    unit: "4 players · 1 hour",
    text: "One station, four controllers — football, fighting and party games.",
    perks: ["Perfect for squads", "Tournament practice", "Bring the noise"],
    featured: true,
  },
  {
    name: "RedHu Member",
    price: "₦12,000",
    unit: "per month",
    text: "For regulars who want every advantage, every visit.",
    perks: ["20% off every session", "Priority booking", "Tournament entry discounts"],
    featured: false,
  },
];

export const pricingNote =
  "Opening rates for our first Port Harcourt center. Current rates are always confirmed at the front desk.";

export const events = [
  {
    title: "Tournament nights",
    text: "Monthly cups across football, racing and fighting games. Entry fees, brackets, prizes and bragging rights on the line.",
    tag: "Monthly",
  },
  {
    title: "Group & birthday bookings",
    text: "Reserve a block of stations for birthdays, send-offs and team hangouts — with your own dedicated staff support.",
    tag: "By reservation",
  },
  {
    title: "Community ladder",
    text: "A running leaderboard for regulars. Climb the ranks, earn member perks and defend your title at the next event.",
    tag: "Ongoing",
  },
];

export const phases = [
  {
    phase: "Phase 1",
    title: "Validation & planning",
    window: "Weeks 1–4",
    points: [
      "Research competitors and willingness to pay",
      "Equipment and premises quotations",
      "Commercial game-use permissions confirmed",
      "First game concept and operating budget locked",
    ],
  },
  {
    phase: "Phase 2",
    title: "Prototype & pilot prep",
    window: "Weeks 5–8",
    points: [
      "Session-management software MVP built",
      "Timing, payment and staff controls tested",
      "First original game prototype playable",
      "Premises selected and equipment finalised",
    ],
  },
  {
    phase: "Phase 3",
    title: "Pilot center launch",
    window: "Months 3–4",
    points: [
      "Open the first center with a focused station count",
      "Launch campaign and opening tournaments",
      "Measure utilisation, spend and operating costs",
    ],
  },
  {
    phase: "Phase 4",
    title: "Optimise & expand",
    window: "Months 5–12",
    points: [
      "Pricing and operations tuned from real data",
      "First original game released when ready",
      "Membership demand assessed",
      "Expansion only when the numbers justify it",
    ],
  },
];

export const teamRoles = [
  { role: "Founder / Studio Lead", focus: "Strategy, game direction, finance and partnerships" },
  { role: "Center Supervisor", focus: "Daily operations, staff coordination, player experience" },
  { role: "Game Assistant", focus: "Front-desk support, station setup, session management" },
  { role: "Game Developer", focus: "Original games, prototypes, testing and live updates" },
  { role: "Software Developer", focus: "Session timers, bookings, payments and reporting" },
  { role: "Marketing & Community", focus: "Socials, events, tournaments and player community" },
];

export const pillars = [
  {
    title: "Game Development",
    text: "Original RedHu titles designed, built and owned in-house — starting with one carefully scoped flagship game.",
    cta: { label: "See our games", to: "/games" },
  },
  {
    title: "Gaming Centers",
    text: "Pay-per-play PlayStation stations, memberships, tournaments and group bookings in a space built for squads.",
    cta: { label: "Explore the centers", to: "/centers" },
  },
  {
    title: "Studio Software",
    text: "Our own management system runs sessions: timers, payments, reservations and reporting — no guesswork, no disputes.",
    cta: { label: "How sessions work", to: "/centers" },
  },
];

export const contactTopics = [
  "General enquiry",
  "Book a session",
  "Tournaments & events",
  "Group & birthday bookings",
  "Game development",
  "Partnership & press",
];

export const faqs = [
  {
    q: "Do I need to bring my own controller?",
    a: "No — every station comes with controllers and accessories included. Personal controllers are welcome as long as they meet our compatibility check at the desk.",
  },
  {
    q: "Can I reserve a station before I arrive?",
    a: "Yes. Send a booking request through the contact form or WhatsApp with your preferred date, time and station type, and we will confirm your slot.",
  },
  {
    q: "What games can I play?",
    a: "Each center curates a library of football, racing, fighting and party titles, plus original RedHu games as they launch. Ask the desk for what's hot this week.",
  },
  {
    q: "Do you host birthdays and private events?",
    a: "Absolutely. Group packages reserve multiple stations with dedicated staff support. Tell us your date and group size and we will build the package.",
  },
];

export const tickerItems = [
  "Street Racing",
  "Football Nights",
  "Fighting Games",
  "Party Brawlers",
  "Tournaments",
  "Original Games",
  "Squad Sessions",
  "Member Perks",
];

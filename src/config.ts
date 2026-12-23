/** Site-wide configuration for pathfinderrewards.com. */
export const SITE = {
  name: "Pathfinder Rewards",
  legalName: "Rangeway Energy, Inc.",
  origin: "https://pathfinderrewards.com",
  description:
    "Pathfinder Rewards is Current Mile's free membership for EV drivers, in development with Nerava. Earn points when you charge, and take them off your next one.",
  email: "hello@currentmile.com",
  phone: "+16502002423",
  phoneDisplay: "(650) 200-2423",
  address: {
    street: "2661 Market Street",
    suite: "STE 85787",
    city: "San Francisco",
    region: "CA",
    postal: "94114",
    country: "US",
  },
};

export const LINKS = {
  currentMile: "https://currentmile.com",
  network: "https://currentmile.com/network",
  contact: "https://currentmile.com/contact",
  privacy: "https://currentmile.com/privacy",
  terms: "https://currentmile.com/terms",
  newsroom: "https://newsroom.currentmile.com",
  nerava: "https://nerava.network",
  bluesky: "https://bsky.app/profile/currentmile.com",
  instagram: "https://instagram.com/CurrentMileEV",
  linkedin: "https://www.linkedin.com/company/currentmile",
  x: "https://x.com/CurrentMileEV",
} as const;

/** FormSubmit endpoint used by the Current Mile site; notes arrive at hello@currentmile.com. */
export const FORM_ACTION = "https://formsubmit.co/hello@currentmile.com";

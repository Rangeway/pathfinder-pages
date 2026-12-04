/** Site-wide configuration for pathfinder.rangeway.co. */
export const SITE = {
  name: "Pathfinder Rewards",
  legalName: "Rangeway Energy, Inc.",
  origin: "https://pathfinder.rangeway.co",
  description:
    "Pathfinder Rewards is Rangeway's free loyalty program for EV drivers, in development with Nerava. Earn points when you charge and spend them on the stop.",
  email: "hello@rangeway.co",
  phone: "+16502002423",
  phoneDisplay: "(650) 200-2423",
  address: {
    street: "2661 Market Street, STE 85787",
    city: "San Francisco",
    region: "CA",
    postal: "94114",
    country: "US",
  },
};

export const LINKS = {
  rangeway: "https://rangeway.co",
  network: "https://rangeway.co/network",
  contact: "https://rangeway.co/contact",
  privacy: "https://rangeway.co/privacy",
  terms: "https://rangeway.co/terms",
  newsroom: "https://newsroom.rangeway.co",
  nerava: "https://nerava.network",
  bluesky: "https://bsky.app/profile/rangeway.co",
  instagram: "https://instagram.com/RangewayEV",
  linkedin: "https://www.linkedin.com/company/rangewayenergy",
  x: "https://x.com/RangewayEV",
} as const;

/** FormSubmit endpoint used by the Rangeway site; notes arrive at hello@rangeway.co. */
export const FORM_ACTION = "https://formsubmit.co/hello@rangeway.co";

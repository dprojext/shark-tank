export const heroStats = [
  {
    title: "ID verified guests",
    highlight: "100%"
  },
  {
    title: "Platform-approved venues only",
    highlight: "Curated"
  },
  {
    title: "Escrow protected engagements",
    highlight: "Secure"
  }
] as const;

export const howItWorks = [
  {
    step: "01",
    title: "Invitation & Identity",
    copy:
      "Private onboarding with concierge verification, encrypted ID capture, and NDA-secured membership contracts."
  },
  {
    step: "02",
    title: "Tasteful Profiles",
    copy:
      "Companions showcase refined interests, availability windows, and platform-approved venues. No explicit content."
  },
  {
    step: "03",
    title: "Escrowed Engagements",
    copy:
      "Members request hourly, half-day, or full-day companionship. Escrow payments and live safety monitoring keep everyone protected."
  }
] as const;

export const safety = [
  {
    title: "Safety Command",
    copy: "Dedicated Safety Officers oversee live engagements, manage panic alerts, and orchestrate wellness check-ins."
  },
  {
    title: "Identity & Venues",
    copy: "Dual biometric verification plus platform-approved venues keep interactions secure yet elegant."
  },
  {
    title: "Encrypted Dialogue",
    copy: "In-app chat is end-to-end encrypted with timed disappearing notes for sensitive itinerary details."
  },
  {
    title: "Escrow & Audits",
    copy: "Funds are protected in regulated escrow while Super Admins maintain compliance audits and dispute mediation."
  }
] as const;

export const tiers = [
  {
    name: "Obsidian",
    subtitle: "Tier I",
    description: "Access to evening engagements and concierge chat.",
    features: ["Invite-only onboarding", "Identity verification", "Escrow payments"],
    accent: false
  },
  {
    name: "Gilded",
    subtitle: "Tier II",
    description: "Half-day bookings, curated venues, priority approvals.",
    features: ["Private venue curation", "Safety officer concierge", "Encrypted dossiers"],
    accent: true
  },
  {
    name: "Imperial",
    subtitle: "Tier III",
    description: "Full-day itineraries with dedicated liaison & legal advisory.",
    features: ["Global scheduling", "Private jet & yacht coordination", "Super Admin audits"],
    accent: false
  }
] as const;

export const companions = [
  {
    name: "Ayla",
    title: "Cultural Curator",
    description: "Specializes in gallery evenings, architectural tours, and refined dining dialogue.",
    availability: "Evenings · 4 cities",
    focus: "Tonight",
    copy: "Modern art gala · Sentosa House",
    portrait: "amber"
  },
  {
    name: "Mateo",
    title: "Lifestyle Strategist",
    description: "Expert in private members clubs, regatta weekends, and mindful escapes.",
    availability: "Weekends · Global",
    focus: "Requested by",
    copy: "G. Laurent",
    portrait: "noir"
  },
  {
    name: "Sora",
    title: "Culinary Liaison",
    description: "Guides bespoke tasting menus and cross-cultural dining etiquette.",
    availability: "Half-day · Asia-Pacific",
    focus: "Duration",
    copy: "4 hrs · Escorted arrival",
    portrait: "dusk"
  }
] as const;

export const faqs = [
  {
    question: "Does Shark tank facilitate sexual services or explicit content?",
    answer:
      "No. Shark tank strictly prohibits sexual services, nudity, and explicit content. Engagements focus on companionship for cultural, social, and lifestyle experiences."
  },
  {
    question: "How are members and companions verified?",
    answer:
      "Admins conduct multi-factor identity checks, background screening, and interview-style onboarding. Safety Officers monitor every engagement in real time."
  },
  {
    question: "What venues are permitted?",
    answer:
      "Only platform-approved restaurants, galleries, resorts, and residences that meet safety and privacy standards are allowed."
  },
  {
    question: "How are payments and commissions handled?",
    answer:
      "Payments sit in escrow until the engagement concludes. The system auto-disburses companion earnings and commissions to Admin and Super Admin accounts after dispute windows."
  }
] as const;

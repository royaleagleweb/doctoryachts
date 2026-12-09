export type LocationSection = {
  heading: string;
  body: string[];
  list?: string[];
  /** Internal links shown under the section as "See also". */
  links?: { href: string; label: string }[];
};

export type Location = {
  slug: string;
  name: string;
  shortName: string;
  state: string;
  region: string;
  /** Primary SEO title (without brand) */
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  content: string[];
  /** Optional extra H2 sections with genuinely local detail (English or Spanish overlay). */
  sections?: LocationSection[];
  neighborhoods: string[];
  marinasNote: string;
  keywords: string[];
  faqs: { question: string; answer: string }[];
};

/** South Florida markets for local organic SEO. */
export const locations: Location[] = [
  {
    slug: "fort-lauderdale",
    name: "Fort Lauderdale",
    shortName: "Fort Lauderdale",
    state: "FL",
    region: "Broward County",
    seoTitle: "Boat & Yacht Repair Fort Lauderdale | Doctor Yachts",
    seoDescription:
      "Mobile boat and yacht mechanic in Fort Lauderdale: engine, outboard, electrical, and cooling repair at your slip. Diagnosis first. Call or request an estimate.",
    h1: "Boat and yacht repair in Fort Lauderdale — dockside, diagnose first",
    intro:
      "Doctor Yachts is a mobile boat and yacht mechanic serving Fort Lauderdale and Broward. We come to your marina or private dock for engine, outboard, electrical, cooling, and maintenance work—diagnosis first, then a clear plan.",
    content: [
      "Fort Lauderdale owners call us when the boat is at the slip and something is wrong—it won’t start, it runs hot, the batteries keep dying, a bilge pump won’t shut off—or when 100-hour or annual service is due. We work on center consoles, sportfish, cabin cruisers, and motor yachts where they live, whenever dock access allows.",
      "Every visit starts with diagnosis. You get plain findings and an estimate for recommended work before major parts or labor are authorized, plus notes you can keep for the next trip, survey, or yard visit.",
      "Fort Lauderdale is one of the densest boating markets in the country, and access is different at every dock: river slips with bridge timing, Intracoastal docks behind gates, private docks at the end of a long driveway. Mobile repair often beats waiting on a tow or a yard slot for no-starts, charging faults, and overheating. When a job really does need a haul-out or a shop, we say so early.",
    ],
    sections: [
      {
        heading: "Where we work in Fort Lauderdale",
        body: [
          "We routinely work dockside in these areas when access allows:",
        ],
        list: [
          "New River and Las Olas: river slips and downtown-area docks, where bridge timing and tie-up space matter",
          "Intracoastal Waterway: Harbor Beach, Rio Vista, and East Fort Lauderdale docks",
          "Port Everglades–adjacent marinas",
          "Private docks across Broward",
          "South along the coast: Dania Beach, Hollywood, and Hallandale-border docks",
        ],
        links: [
          { href: "/locations/dania-beach", label: "Boat repair in Dania Beach" },
          { href: "/locations/hollywood-fl", label: "Boat repair in Hollywood" },
          { href: "/locations/miami", label: "Boat repair in Miami" },
        ],
      },
      {
        heading: "Mobile repair or a yard? Honest triage",
        body: [
          "Starting at the dock saves towing and yard minimums for no-starts, dead batteries, charging faults, impeller and cooling jobs, bilge pumps, and routine service. Bottom work, major running gear, structural fiberglass, and long tear-downs belong in a yard, and we will tell you that on the first visit rather than the third.",
          "If the boat is flooding or there is a fire risk, call emergency services first. That is not a mechanic appointment.",
        ],
        links: [
          { href: "/services/mobile-boat-repair", label: "Mobile boat repair" },
          { href: "/guides/emergency-boat-repair-fort-lauderdale", label: "Emergency boat repair guide" },
          { href: "/guides/mobile-boat-repair-vs-shop", label: "Mobile repair vs shop" },
        ],
      },
      {
        heading: "Outboards, inboards, and scheduled service",
        body: [
          "Outboards on center consoles and fishing boats, and inboard or sterndrive gas and diesel engines on cruisers and yachts, are everyday work here. Scheduled service is part of it: 100-hour and annual saltwater service before the season or a trip, and the heavier 300-hour inspection when the hours call for it.",
        ],
        links: [
          { href: "/services/outboard-motor-repair", label: "Outboard motor repair" },
          { href: "/services/marine-engine-repair", label: "Marine engine repair" },
          { href: "/services/100-hour-service", label: "100 hour boat service" },
          { href: "/services/300-hour-service", label: "300-hour service" },
          { href: "/services/boat-maintenance", label: "Boat maintenance" },
        ],
      },
      {
        heading: "What to have ready when you call",
        body: [
          "A few details let us confirm a visit and bring the right parts the first time:",
        ],
        list: [
          "Marina name, slip number, gate or security instructions, and parking",
          "Boat type and engine make, model, and hours if you know them",
          "What the boat does, and when it happens (cold start, hot restart, at cruise)",
          "Photos or a short video of the problem or the hour meter",
          "The days that work for you",
        ],
        links: [
          { href: "/book", label: "Book a visit" },
          { href: "/free-estimate", label: "Request an estimate" },
          { href: "/about", label: "About Doctor Yachts" },
          { href: "/", label: "Doctor Yachts home" },
        ],
      },
    ],
    neighborhoods: [
      "Las Olas / New River",
      "Intracoastal waterways",
      "Port Everglades area",
      "East Fort Lauderdale docks",
      "Harbor Beach",
      "Rio Vista",
      "Dania Beach marinas",
      "Hollywood / Hallandale docks",
    ],
    marinasNote:
      "We routinely work dockside at Fort Lauderdale and Broward marinas and private docks when access allows—including New River, Intracoastal, and Port Everglades–adjacent marinas. Share your marina, slip, and gate details when you book.",
    keywords: [
      "boat repair Fort Lauderdale",
      "yacht repair Fort Lauderdale",
      "boat mechanic Fort Lauderdale",
      "mobile boat mechanic Fort Lauderdale",
      "outboard motor repair Fort Lauderdale",
      "marine engine repair Fort Lauderdale",
      "dockside boat repair Fort Lauderdale",
      "emergency boat repair Fort Lauderdale",
      "boat maintenance Fort Lauderdale",
      "boat repair near me Fort Lauderdale",
    ],
    faqs: [
      {
        question: "Do you provide dockside boat repair in Fort Lauderdale?",
        answer:
          "Yes. When access allows, we perform Fort Lauderdale dockside and marina service for engines, electrical, diagnostics, and maintenance—so many jobs don’t require a haul-out.",
      },
      {
        question: "Do you repair yachts as well as smaller boats in Fort Lauderdale?",
        answer:
          "Yes. We service recreational boats and yachts—center consoles, sportfish, cabin cruisers, and motor yachts—matched to systems complexity and dock access. If a job needs a yard or a haul-out, we tell you early.",
      },
      {
        question: "What areas near Fort Lauderdale do you cover?",
        answer:
          "We serve Fort Lauderdale and greater Broward, including nearby marina corridors such as Dania Beach, Hollywood, and Hallandale. Ask when booking if you’re unsure about access.",
      },
      {
        question: "Can you do emergency boat repair in Fort Lauderdale?",
        answer:
          "We triage urgent no-starts, overheating, and safety-critical issues when capacity allows. Call for the fastest response; book online for planned work.",
      },
      {
        question: "Do you work on outboards in Fort Lauderdale?",
        answer:
          "Yes. No-starts, overheating, power loss, charging faults, and interval service on outboards are common calls, and many are done at the dock when access and parts allow.",
      },
      {
        question: "Can you do 100-hour service at my Fort Lauderdale dock?",
        answer:
          "Usually yes. Oil and filters, gear lube, impeller and cooling checks, zincs, belts, and batteries can be done dockside when the boat is floating and accessible.",
      },
      {
        question: "What should I have ready when I call a boat mechanic in Fort Lauderdale?",
        answer:
          "The marina and slip (or private dock address), gate and parking notes, the boat type and engine make and hours if you know them, and what the boat does. Photos or a short video help.",
      },
      {
        question: "How do estimates work for Fort Lauderdale boat repair?",
        answer:
          "After we understand the symptoms and location, we give you an estimate for recommended work before you authorize major parts and labor. Call or use the estimate form to start.",
      },
    ],
  },
  {
    slug: "pompano-beach",
    name: "Pompano Beach",
    shortName: "Pompano Beach",
    state: "FL",
    region: "Broward County",
    seoTitle: "Mobile Boat Repair | Doctor Yachts | Pompano Beach, FL",
    seoDescription:
      "Get reliable mobile boat repair services in Pompano Beach, FL. Engines, electrical, maintenance & dockside service. Free estimates — Doctor Yachts.",
    h1: "Mobile boat repair in Pompano Beach, FL",
    intro:
      "We offer mobile boat repairs and more in Pompano Beach, FL—on-site engine, electrical, and systems service so you can get back on the water.",
    content: [
      "When your boat needs repairs so you can enjoy the water again, Doctor Yachts is ready to help in Pompano Beach and nearby Broward docks. Mobile boat repair means we come to the marina, private dock, or storage when access allows.",
      "We can lend a hand with marine engine repair, boat electrical repairs, cooling system service, boat plumbing and bilge issues, and routine boat maintenance.",
      "Call for a free estimate or book online. Whether the vessel is at home or the dock, reliable boat services for a thriving coastal community are what we do.",
      "Pompano Beach and Lighthouse Point owners often want the same outcome as Fort Lauderdale searchers: a mobile boat mechanic who shows up prepared, diagnoses before parts, and gets the weekend trip back on track. Hillsboro Inlet–area docks and Intracoastal slips are routine coverage.",
    ],
    neighborhoods: [
      "Hillsboro Inlet area",
      "Intracoastal Pompano",
      "Lighthouse Point docks",
      "Deerfield Beach waterways",
      "Local marinas & private docks",
    ],
    marinasNote:
      "Share marina name, slip, and gate access when you book. Pompano Beach and Lighthouse Point docks are routine coverage for mobile work.",
    keywords: [
      "mobile boat repair Pompano Beach",
      "boat repair Pompano Beach FL",
      "boat mechanic Pompano Beach",
      "dockside boat repair Pompano",
      "marine engine repair Pompano Beach",
    ],
    faqs: [
      {
        question: "Do you offer mobile boat repair in Pompano Beach?",
        answer:
          "Yes. We provide on-site and dockside boat repair in Pompano Beach and nearby Broward locations when access and scheduling allow.",
      },
      {
        question: "Do you cover Lighthouse Point?",
        answer:
          "Yes. Lighthouse Point and nearby Intracoastal docks are part of our Broward mobile coverage. Confirm access details when you book.",
      },
      {
        question: "What boat problems do you fix in Pompano Beach?",
        answer:
          "No-starts, electrical and charging faults, overheating/cooling issues, bilge and pumps, outboard and inboard engine repair, and scheduled boat maintenance—dockside when access allows.",
      },
    ],
  },
  {
    slug: "miami",
    name: "Miami",
    shortName: "Miami",
    state: "FL",
    region: "Miami-Dade County",
    seoTitle: "Boat Mechanic Miami & Miami Beach | Doctor Yachts",
    seoDescription:
      "Mobile boat mechanic for Miami and Miami Beach: engine, electrical, and maintenance service at your dock, scheduled ahead. Call or request an estimate.",
    h1: "Boat repair and mobile marine service in Miami & Miami Beach",
    intro:
      "From Miami Beach to Biscayne Bay and Miami marinas, Doctor Yachts delivers specialist boat repair and yacht mechanic service—engines, electrical systems, diagnostics, and maintenance with dockside discipline.",
    content: [
      "Miami boat owners need fast, competent marine repair: salt exposure, year-round use, and complex electrical loads on modern center consoles and yachts. Doctor Yachts is the mechanic-focused alternative to waitlists and guesswork.",
      "Miami and Miami Beach owners get diagnostic-first work: no-start diagnosis, overheating, charging faults, generator issues, bilge reliability, and seasonal maintenance.",
      "We coordinate marina and private dock access across Miami-Dade when the job allows. Priority response is available for safety-critical and no-start situations subject to schedule.",
      "From Biscayne Bay to Miami Beach and north toward Aventura, access rules vary by property. Include marina name, slip, parking, and security notes when you book so mobile service can confirm the visit without delay.",
    ],
    sections: [
      {
        heading: "How a Miami boat mechanic visit works",
        body: [
          "Miami and Miami Beach visits are scheduled in advance, with access details confirmed before we head to the boat. For a no-start, call and we will tell you honestly how soon we can reach it. If a job needs a yard or a haul-out, we say so up front.",
          "Send these when you book so the visit can be confirmed quickly:",
        ],
        list: [
          "Marina name, slip number, and any gate, security, or parking instructions",
          "Boat type and engine make, model, and hours if you know them",
          "What the boat does and when it happens",
          "Photos or a short video of the problem",
        ],
        links: [
          { href: "/book", label: "Book a visit" },
          { href: "/services/mobile-boat-repair", label: "Mobile boat repair" },
          { href: "/services/marine-engine-repair", label: "Marine engine repair" },
          { href: "/locations/fort-lauderdale", label: "Boat repair in Fort Lauderdale" },
        ],
      },
    ],
    neighborhoods: [
      "Miami Beach",
      "Biscayne Bay",
      "Coconut Grove",
      "Key Biscayne",
      "Aventura / North Miami docks",
      "Downtown / Brickell marina access",
      "Coral Gables waterways",
    ],
    marinasNote:
      "Miami and Miami Beach marina access varies by property. Include marina name, slip, and any security instructions in your booking notes.",
    keywords: [
      "boat mechanic Miami",
      "yacht mechanic Miami",
      "boat repair Miami",
      "boat repair Miami Beach",
      "yacht repair Miami FL",
      "mobile boat mechanic Miami",
      "marine electrical Miami",
    ],
    faqs: [
      {
        question: "Do you offer mobile boat repair in Miami?",
        answer:
          "Yes. We provide dockside and mobile-ready boat repair across Miami and Miami Beach when access and scheduling allow—ideal for no-start, electrical, and many maintenance jobs.",
      },
      {
        question: "Can you service boats in Miami Beach?",
        answer:
          "Yes. Miami Beach and nearby Biscayne Bay docks are part of our South Florida coverage. Share location details when you book for the fastest confirmation.",
      },
      {
        question: "Do you have a boat mechanic who comes to Miami, or do I bring the boat to Fort Lauderdale?",
        answer:
          "We come to the boat. Miami and Miami Beach visits are scheduled in advance once marina or dock access is confirmed, so call or book with the marina, slip, and symptoms.",
      },
      {
        question: "Do you repair both boats and yachts in Miami?",
        answer:
          "Yes. We service recreational boats and yachts—center consoles through motor yachts—matched to systems complexity and dock access.",
      },
    ],
  },
  {
    slug: "palm-beach",
    name: "Palm Beach",
    shortName: "Palm Beach",
    state: "FL",
    region: "Palm Beach County",
    seoTitle: "Yacht & Boat Mechanic Palm Beach County | Doctor Yachts",
    seoDescription:
      "Yacht and boat mechanic for Palm Beach County: engine repair, marine electrical, diagnostics, and dockside maintenance, scheduled ahead. Request an estimate.",
    h1: "Yacht & boat mechanic in Palm Beach County, FL",
    intro:
      "Doctor Yachts serves Palm Beach, West Palm Beach, and Palm Beach County with precision marine mechanics—yacht engine repair, boat maintenance, electrical systems, and dockside service.",
    content: [
      "Palm Beach County owners expect discreet, high-standard service. Doctor Yachts brings specialist yacht mechanic skill to private docks and marinas—from Palm Beach to West Palm Beach and surrounding waterways.",
      "We focus on reliability: engine diagnostics and repair, marine electrical troubleshooting, generator service, bilge and systems care, and scheduled boat maintenance before season or extended cruising.",
      "If you’re searching for a Palm Beach boat mechanic or yacht repair near West Palm Beach, you’ll get clear findings, professional dockside manners, and a plan that prioritizes what actually needs fixing.",
      "Gated communities and private docks are common north of Broward. Provide gate codes, dock location, and vessel details when booking so service arrives prepared and on time.",
    ],
    neighborhoods: [
      "Palm Beach",
      "West Palm Beach",
      "Lake Worth / Lantana docks",
      "Jupiter / northern Palm Beach County",
      "Boynton Beach waterways",
      "Intracoastal Palm Beach County",
    ],
    marinasNote:
      "Private docks and gated communities are common in Palm Beach County. Provide access instructions when booking so service arrives prepared.",
    keywords: [
      "yacht mechanic Palm Beach",
      "boat mechanic Palm Beach",
      "yacht repair West Palm Beach",
      "boat repair Palm Beach County",
      "marine mechanic West Palm Beach",
      "dockside boat service Palm Beach",
    ],
    faqs: [
      {
        question: "Do you service West Palm Beach and Palm Beach?",
        answer:
          "Yes. We serve Palm Beach County including Palm Beach, West Palm Beach, and nearby Intracoastal marinas and private docks.",
      },
      {
        question: "Can you work at a private dock in Palm Beach?",
        answer:
          "Yes, when access is arranged. Share gate codes, dock location, and vessel details in your booking so we can plan the visit correctly.",
      },
    ],
  },
  {
    slug: "dania-beach",
    name: "Dania Beach",
    shortName: "Dania Beach",
    state: "FL",
    region: "Broward County",
    seoTitle: "Dania Beach Boat Repair | Mobile Mechanic | Doctor Yachts",
    seoDescription:
      "Mobile boat mechanic for Dania Beach, FL: engine, outboard, electrical, and maintenance at your dock, minutes from Fort Lauderdale. Call or request an estimate.",
    h1: "Boat repair in Dania Beach, FL",
    intro:
      "Doctor Yachts provides boat repair and mobile mechanic service for Dania Beach marinas and docks—minutes from Fort Lauderdale’s service corridor.",
    content: [
      "Dania Beach sits in the middle of Broward boating. Owners searching for boat repair Dania Beach often need the same mobile engine, electrical, and maintenance work we do daily in Fort Lauderdale.",
      "We come dockside when access allows for no-starts, overheating, charging issues, and scheduled service. Free estimates after we understand symptoms and location.",
      "If your boat is between Hollywood and Fort Lauderdale, Dania Beach is core coverage—not a stretch call.",
      "Many Dania Beach owners compare Fort Lauderdale yards with mobile service. For intermittent electrical faults, outboard no-starts, and impeller/cooling jobs, dockside diagnosis is often the faster path—especially when the boat is already in a working slip.",
      "We treat Dania Beach as part of the same Broward coverage as Fort Lauderdale: diagnose first, free estimates on recommended work, and honest guidance when a job needs haul-out instead of mobile repair.",
    ],
    neighborhoods: [
      "Dania Beach marinas",
      "Intracoastal Dania",
      "Near Fort Lauderdale border docks",
    ],
    marinasNote: "Share marina name and slip when booking. Dania Beach is routine Broward coverage.",
    keywords: [
      "boat repair Dania Beach",
      "boat mechanic Dania Beach FL",
      "mobile boat repair Dania Beach",
      "marine service Dania Beach",
    ],
    faqs: [
      {
        question: "Do you service boats in Dania Beach?",
        answer:
          "Yes. Dania Beach docks and marinas are part of our Broward mobile and dockside coverage.",
      },
      {
        question: "What services are available in Dania Beach?",
        answer:
          "Marine engine and outboard repair, boat electrical repairs, cooling system service, bilge/plumbing, diagnostics, maintenance, and mobile dockside visits when access allows.",
      },
      {
        question: "Is Dania Beach covered the same as Fort Lauderdale?",
        answer:
          "Yes. Dania Beach is core Broward coverage—not a rare stretch call. Share marina and symptoms when you book for the fastest confirmation.",
      },
    ],
  },
  {
    slug: "hollywood-fl",
    name: "Hollywood",
    shortName: "Hollywood",
    state: "FL",
    region: "Broward County",
    seoTitle: "Hollywood FL Boat Repair | Mobile Mechanic | Doctor Yachts",
    seoDescription:
      "Mobile boat mechanic for Hollywood, FL: engine, electrical, and maintenance at your dock, including Hallandale-border marinas. Call or request an estimate.",
    h1: "Boat repair in Hollywood, Florida",
    intro:
      "Mobile boat repair and dockside mechanic service for Hollywood, FL owners—engines, electrical, and maintenance without always towing first.",
    content: [
      "Hollywood, FL boaters sit between Miami-Dade and Fort Lauderdale service options. Doctor Yachts covers Hollywood docks for mobile boat repair, outboard and inboard issues, and electrical faults.",
      "Book a free estimate with your marina and symptoms. We’ll confirm access and whether the job is a dockside fix or needs a different path.",
      "Owners searching for boat repair Hollywood FL or a boat mechanic near Hallandale often need weekend reliability: no-starts, weak charging, overheating, and bilge pump failures. We diagnose at the dock when access allows so you are not always towing first.",
      "Hollywood Intracoastal and nearby private docks are within routine Broward coverage. Include marina name, slip, parking, and gate details when you book so mobile service can plan the visit correctly.",
      "Free estimates after we understand the symptom and location. Same diagnose-first standard as our Fort Lauderdale and South Florida work.",
    ],
    neighborhoods: [
      "Hollywood Intracoastal",
      "North / South Hollywood docks",
      "Near Hallandale border",
    ],
    marinasNote: "Include marina, slip, and parking notes for Hollywood service calls.",
    keywords: [
      "boat repair Hollywood FL",
      "boat mechanic Hollywood Florida",
      "mobile boat repair Hollywood FL",
      "boat repair Hallandale",
      "dockside boat mechanic Hollywood",
    ],
    faqs: [
      {
        question: "Do you come to Hollywood, FL for boat repair?",
        answer:
          "Yes. Hollywood is within our Broward mobile coverage for dockside engine, electrical, and maintenance work when access allows.",
      },
      {
        question: "Do you cover Hallandale area docks?",
        answer:
          "Yes. Hallandale-border docks near Hollywood are typically within coverage. Confirm access details when you book.",
      },
      {
        question: "What boat problems do you fix in Hollywood?",
        answer:
          "No-starts, electrical and charging issues, overheating/cooling, outboard and inboard engine repair, bilge/pumps, diagnostics, and scheduled maintenance.",
      },
    ],
  },
];

export function getLocationBySlug(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export const primaryMarket = "South Florida";
export const cityList = locations.map((l) => l.name);
/** Visible chrome — keep the Pompano URL, do not promote it in global lists. */
export const publicLocations = locations.filter((l) => l.slug !== "pompano-beach");
export const cityListText =
  "Fort Lauderdale, Dania Beach, Hollywood, Miami, and Palm Beach";

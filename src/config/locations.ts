import type { ImageName } from './images.generated';

/**
 * SINGLE SOURCE OF TRUTH for location phone numbers and service areas.
 * Every header, footer, floating button, CTA and form on a location page reads from here.
 */
export type LocationId = 'cincinnati' | 'ohio';

export interface FaqItem {
  q: string;
  a: string;
}

export interface LocationSegmentCopy {
  heroTitle: string;
  heroAccent: string;
  heroLead: string;
  intro: string[];
  localNotes: { title: string; body: string }[];
  faqs: FaqItem[];
}

export interface Location {
  id: LocationId;
  /** 'city' for a city page, 'state' for a statewide page (schema uses State instead of City). */
  scope: 'city' | 'state';
  /** Place name used in copy ("in Cincinnati", "in Ohio"). */
  city: string;
  state: string;
  stateCode: string;
  label: string; // "Cincinnati, OH"
  phoneDisplay: string;
  phoneHref: string; // tel: link
  phoneE164: string;
  /**
   * Communities served. Intentionally empty until the owner confirms coverage.
   * Example: ['Norwood', 'Blue Ash']
   */
  serviceAreas: string[];
  /** Optional confirmed ZIP codes. Leave empty if unknown. */
  zipCodes: string[];
  /** Verified street address. Leave null — never invent one. */
  address: null | { street: string; city: string; region: string; postalCode: string };
  heroImage: ImageName;
  cardImage: ImageName;
  imageAlt: string;
  tagline: string;
  overview: string[];
  climateNote: { title: string; body: string };
  faqs: FaqItem[];
  residential: LocationSegmentCopy;
}

/** One phone line for the whole business. */
const phone = { phoneDisplay: '(283) 210-7627', phoneHref: 'tel:+12832107627', phoneE164: '+12832107627' };

export const locations: Record<LocationId, Location> = {
  cincinnati: {
    id: 'cincinnati',
    scope: 'city',
    city: 'Cincinnati',
    state: 'Ohio',
    stateCode: 'OH',
    label: 'Cincinnati, OH',
    ...phone,
    serviceAreas: [],
    zipCodes: [],
    address: null,
    heroImage: 'res-house-dusk',
    cardImage: 'res-brick-driveway',
    imageAlt: 'Home with lit garage doors at dusk',
    tagline: 'Garage door repair and installation for Cincinnati homes.',
    overview: [
      'Premium Garage Door Services, also known as Premium Door Services, brings Cincinnati homeowners honest pricing, free onsite estimates and a team that does not leave until your door works the way it should.',
      'Whether a spring has snapped on a frosty morning, your opener has stopped responding, or you are ready to replace a tired door with something new, one call to (283) 210-7627 connects you with a technician who can help, 24 hours a day, 7 days a week.',
    ],
    climateNote: {
      title: 'Built for Cincinnati’s freeze and thaw',
      body: 'Cincinnati winters hover around freezing, so doors go through freeze–thaw cycles again and again, and the Ohio River valley keeps summers humid. Both wear springs, rollers and seals. A seasonal tune-up is one of the simplest ways to avoid a door that will not open.',
    },
    faqs: [
      {
        q: 'Is Premium Door Services the same company as Premium Garage Door Services in Cincinnati?',
        a: 'Yes. Premium Garage Door Services is also known as Premium Door Services. In Cincinnati, call (283) 210-7627 or request a free estimate on this website.',
      },
      {
        q: 'Which phone number should I call for garage door service in Cincinnati?',
        a: 'Call (283) 210-7627. The line is available 24/7 for emergencies such as broken springs, stuck doors and opener failures.',
      },
      {
        q: 'Do you offer same-day garage door repair in Cincinnati?',
        a: 'Yes — we offer same-day service whenever possible. Call (283) 210-7627 and we will confirm the earliest available appointment for your address.',
      },
      {
        q: 'Is the onsite estimate really free in Cincinnati?',
        a: 'Yes. We provide free onsite estimates for repairs, installations, replacements and upgrades, so you know your options before any work begins.',
      },
      {
        q: 'My garage is on a hillside or under the house. Can you work on it?',
        a: 'Yes. Tuck-under and hillside garages are common in Cincinnati. Tell us about the garage when you call and we will bring what the job needs.',
      },
      {
        q: 'Do you serve my neighborhood?',
        a: 'We serve homeowners in Cincinnati and nearby communities. Call (283) 210-7627 or send a request with your ZIP code and we will confirm availability at your address.',
      },
    ],
    residential: {
      heroTitle: 'Residential garage door service',
      heroAccent: 'for Cincinnati homes',
      heroLead: 'Spring replacement, opener repair, off-track doors and new installations for Cincinnati homeowners — with free onsite estimates and 24/7 emergency help.',
      intro: [
        'For many Cincinnati households the garage door is the front door they actually use. When it stops working, everything from the school run to home security is affected.',
        'Our Cincinnati technicians handle the full range of residential garage door work — from a single broken cable to a complete door and opener replacement — and we explain every recommendation before we pick up a tool.',
      ],
      localNotes: [
        { title: 'Freeze–thaw springs', body: 'Temperatures that swing above and below freezing put extra stress on torsion springs. If yours are near the end of their life, replacing them before winter avoids a door that will not lift on a cold morning.' },
        { title: 'Hillside and tuck-under garages', body: 'Steep driveways and garages built under the house are part of Cincinnati. We set up doors and openers so they close evenly on sloped floors and run quietly under living space.' },
        { title: 'Curb appeal that lasts', body: 'Planning a new door? We provide a free onsite estimate and recommend a door that suits your home, your budget and the weather it will face.' },
      ],
      faqs: [
        { q: 'How quickly can you fix a broken spring in Cincinnati?', a: 'Broken springs are one of our most common emergency calls. We aim to get your door working again within hours, and same-day service is offered whenever possible. Call (283) 210-7627.' },
        { q: 'Should I try to open a door with a broken spring?', a: 'No. Springs carry most of the door’s weight; without them the door is extremely heavy and can fall. Leave it closed, keep people and vehicles clear, and call us.' },
        { q: 'Can you program my new remote or keypad?', a: 'Yes. Remote programming and keypad setup are part of our opener service, along with motor replacement and sensor alignment.' },
        { q: 'Do you install new residential garage doors in Cincinnati?', a: 'Yes. We offer new door installation and replacement, starting with a free onsite estimate on new doors.' },
      ],
    },
  },

  ohio: {
    id: 'ohio',
    scope: 'state',
    city: 'Ohio',
    state: 'Ohio',
    stateCode: 'OH',
    label: 'Ohio',
    ...phone,
    serviceAreas: [],
    zipCodes: [],
    address: null,
    heroImage: 'res-house-two-storey',
    cardImage: 'res-house-suburban',
    imageAlt: 'Two-storey home with a white double garage door',
    tagline: 'Garage door repair and installation for homes across Ohio.',
    overview: [
      'Premium Garage Door Services (also known as Premium Door Services) serves Ohio homeowners with fast, dependable garage door repair, opener service and new door installation — backed by free onsite estimates and our satisfaction guarantee.',
      'From a door that has slipped off its track to a full replacement, our line is answered 24/7 at (283) 210-7627, and same-day service is offered whenever possible. Call with your address and we will confirm we can reach you.',
    ],
    climateNote: {
      title: 'Ready for Ohio’s seasons',
      body: 'Ohio sees lake-effect snow in the north, freeze–thaw winters across the state and humid summers with strong storms. Springs and cables fatigue, rollers wear and weather seals harden. Regular maintenance keeps your door balanced and quiet year-round.',
    },
    faqs: [
      {
        q: 'Is Premium Door Services the same company as Premium Garage Door Services in Ohio?',
        a: 'Yes. Premium Garage Door Services is also known as Premium Door Services. In Ohio, call (283) 210-7627 or request a free estimate on this website.',
      },
      {
        q: 'Which phone number should I call for garage door service in Ohio?',
        a: 'Call (283) 210-7627. It is available 24/7 for urgent problems such as broken springs, stuck doors and opener failures.',
      },
      {
        q: 'Do you serve my part of Ohio?',
        a: 'We serve homeowners in Cincinnati and other Ohio communities. Call (283) 210-7627 or send a request with your ZIP code and we will confirm availability at your address.',
      },
      {
        q: 'Do you provide free estimates in Ohio?',
        a: 'Yes. We offer free onsite estimates for repair, installation, replacement and upgrade work.',
      },
      {
        q: 'My door is noisy and shaky. Is that a problem?',
        a: 'Grinding, squeaking or shaking often points to worn rollers, loose hardware or a door that is out of balance. A tune-up — lubrication, hardware tightening and balance testing — usually resolves it and prevents bigger repairs.',
      },
      {
        q: 'Do you offer same-day service in Ohio?',
        a: 'Same-day service is offered whenever possible. Call (283) 210-7627 to check the earliest appointment for your address.',
      },
    ],
    residential: {
      heroTitle: 'Residential garage door service',
      heroAccent: 'for Ohio homes',
      heroLead: 'Broken springs, opener problems, off-track doors and new garage doors for Ohio homeowners — free onsite estimates, 24/7 emergency service.',
      intro: [
        'When your garage door will not open, you need someone who answers the phone, shows up and fixes it properly. That is what our Ohio team is here to do.',
        'We repair and replace springs, cables, rollers and openers, realign off-track doors, and install new residential doors — and we always recommend the most cost-effective option for your door’s age and condition.',
      ],
      localNotes: [
        { title: 'Snow and freeze–thaw', body: 'Repeated freezing and thawing, and heavy snow in parts of the state, stress springs, cables and bottom seals. Annual maintenance catches fatigue early and keeps the door balanced.' },
        { title: 'Smooth summer operation', body: 'Heat and humidity can dry out lubricants and swell weather seals. A tune-up keeps rollers and hinges moving quietly.' },
        { title: 'Upgrade with confidence', body: 'Thinking about a new door or opener? Get a free onsite estimate and honest advice on whether repair or replacement makes more sense.' },
      ],
      faqs: [
        { q: 'How fast can you repair my garage door in Ohio?', a: 'Most repairs are completed within a few hours, depending on the issue and parts required. Same-day service is offered whenever possible — call (283) 210-7627.' },
        { q: 'My door came off its track — can I keep using it?', a: 'Please do not. An off-track door can fall or cause more damage. Stop using it, keep the area clear and call us for track realignment.' },
        { q: 'Do you work on all opener brands?', a: 'Our technicians work with most major garage door and opener brands. Tell us what you have when you call.' },
        { q: 'Should I repair or replace my door?', a: 'We inspect your system and recommend the most cost-effective solution based on age, condition, safety and repair costs.' },
      ],
    },
  },
};

export const locationList: Location[] = [locations.cincinnati, locations.ohio];

export function getLocation(id: string | undefined): Location | undefined {
  return id && id in locations ? locations[id as LocationId] : undefined;
}

export function otherLocation(id: LocationId): Location {
  return id === 'cincinnati' ? locations.ohio : locations.cincinnati;
}

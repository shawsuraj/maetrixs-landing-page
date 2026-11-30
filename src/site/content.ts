export type Ring = 'new' | 'again' | 'deep';

export interface Moment {
  who: string;
  what: string;
  time: string;
  ring: Ring;
}

export interface Mode {
  slug: string;
  name: string;
  summary: string;
  status: string;
  now?: boolean;
  title: string;
  lead: string;
  moments: Moment[];
  points: { title: string; body: string }[];
}

export const CONTACT_EMAIL = 'shaw@maetrixs.com';

export const JOIN_MAILTO =
  `mailto:${CONTACT_EMAIL}` +
  `?subject=${encodeURIComponent('Add me to the Maetrixs waitlist')}` +
  `&body=${encodeURIComponent('Hi, please add me to the Maetrixs waitlist.\n\nI am a: (student / professional / other)\nCity:\n')}`;

export const modes: Mode[] = [
  {
    slug: 'students',
    name: 'Students',
    summary: 'Turn the faces from freshers week into friends you still see in spring.',
    status: 'Testing in London now',
    now: true,
    title: 'Turn freshers week into friendships.',
    lead:
      'You meet more people in your first term than in the next three years. Maetrixs helps you notice who you click with, and see them again before term gets busy.',
    moments: [
      { who: 'Amara', what: 'Coffee after the seminar', time: '40 min', ring: 'again' },
      { who: 'Priya', what: 'Dinner with the flat', time: '2 h', ring: 'deep' },
      { who: 'Jonah', what: 'Met at climbing society', time: '1 h', ring: 'new' },
    ],
    points: [
      {
        title: 'Remember who you met',
        body: 'A first name and one line of context, so the person from the society social is not lost by Wednesday.',
      },
      {
        title: 'See them again',
        body: 'A gentle nudge when someone you liked is drifting, and the next coffee is one tap away.',
      },
      {
        title: 'Watch it build',
        body: 'By the end of term you can see which friendships grew, hour by hour.',
      },
    ],
  },
  {
    slug: 'travelers',
    name: 'Travellers',
    summary: 'Keep the people you meet abroad from becoming just a memory.',
    status: 'Later',
    title: 'Keep the people you meet on the road.',
    lead:
      'Hostels, night trains and long dinners in other cities. Maetrixs helps you remember who mattered, and stay close once you are home.',
    moments: [
      { who: 'Marco', what: 'Hike in the Dolomites', time: '5 h', ring: 'deep' },
      { who: 'Lena', what: 'Call, Berlin to London', time: '45 min', ring: 'again' },
      { who: 'Aiko', what: 'Shared table in Lisbon', time: '1 h 30 min', ring: 'new' },
    ],
    points: [
      {
        title: 'Remember where and when',
        body: 'Who you met, the city, and one detail worth keeping. Nothing else about them.',
      },
      {
        title: 'Calls count too',
        body: 'Distance changes how you meet. A long call still adds to the hours.',
      },
      {
        title: 'Plan the reunion',
        body: 'See who you have drifted from, and send the message before another year goes by.',
      },
    ],
  },
  {
    slug: 'party',
    name: 'Nights out',
    summary: 'Some of the best people you meet, you meet at 1 a.m.',
    status: 'Later',
    title: 'Make a great night into a repeat friend.',
    lead:
      'The best people often turn up at a gig or a party. Log them in a second on the night, and sort out the rest the next day.',
    moments: [
      { who: 'Sam', what: 'Gig, then chips', time: '3 h', ring: 'new' },
      { who: 'Sam', what: 'Brunch the next weekend', time: '1 h 30 min', ring: 'again' },
      { who: 'Tolu', what: 'Walked home the long way', time: '50 min', ring: 'deep' },
    ],
    points: [
      {
        title: 'Quick capture',
        body: 'A name and a word on the night. Nothing more is needed until morning.',
      },
      {
        title: 'Finish it tomorrow',
        body: 'Add how long, how it felt, and whether you want to see them again.',
      },
      {
        title: 'Turn it into a plan',
        body: 'The second meet is the one that counts. Maetrixs makes it easy to suggest.',
      },
    ],
  },
  {
    slug: 'professionals',
    name: 'Professionals',
    summary: 'Keep the human side of work from slipping when life gets busy.',
    status: 'Later',
    title: 'Keep work friendships alive when you are busy.',
    lead:
      'The colleague who could be a friend, the mentor you keep meaning to call, the people from your last team. Maetrixs looks after the time, not the contact list.',
    moments: [
      { who: 'Daniel', what: 'Lunch with the old team', time: '1 h', ring: 'again' },
      { who: 'Ife', what: 'Walk and talk', time: '50 min', ring: 'deep' },
      { who: 'Ruth', what: 'Met at a talk', time: '30 min', ring: 'new' },
    ],
    points: [
      {
        title: 'Not a CRM',
        body: 'No pipelines and no lead scores. Just the people you want to stay close to.',
      },
      {
        title: 'Rhythm, not reminders',
        body: 'Maetrixs learns how often you usually see someone, and tells you when it slips.',
      },
      {
        title: 'Time that counts',
        body: 'Real hours together, so you can see which relationships you are actually investing in.',
      },
    ],
  },
  {
    slug: 'creators',
    name: 'Creators',
    summary: 'Stay close to the people you make things with.',
    status: 'Later',
    title: 'Stay close to the people you make things with.',
    lead:
      'Collaborators, mentors and the friend who always gives honest notes. Maetrixs tracks the time that keeps those relationships alive.',
    moments: [
      { who: 'Noor', what: 'Studio session', time: '3 h', ring: 'deep' },
      { who: 'Kai', what: 'Coffee after the open mic', time: '45 min', ring: 'new' },
      { who: 'Mara', what: 'Notes on the new track', time: '1 h', ring: 'again' },
    ],
    points: [
      {
        title: 'Remember the spark',
        body: 'Who you met, where, and what you talked about making together.',
      },
      {
        title: 'Keep collaborations going',
        body: 'A nudge before a good working relationship goes quiet.',
      },
      {
        title: 'Your circle in one place',
        body: 'Collaborators, mentors and supporters, with the time you spend with each.',
      },
    ],
  },
];

export const modeBySlug = (slug: string) => modes.find((m) => m.slug === slug);

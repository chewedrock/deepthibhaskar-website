// All site text lives here, so it can be edited without touching the layout.
// Drafted from Deepthi's CV (Dec 2026). Edit freely.

export const site = {
  name: 'Deepthi Bhaskar',
  roles: 'Singer · Performer · Facilitator',
  email: 'mail@deepthibhaskar.com',
  city: 'Bangalore, India',
  description:
    'Deepthi Bhaskar is a Bangalore-based Carnatic vocalist, playback theatre performer and voice and theatre facilitator.',
  // Add profile links here as [label, url]; the footer and header show them automatically.
  social: [],
};

export const hero = {
  // Set to a hi-res live performance photo (e.g. '/media/hero.jpg'). Empty = dusk gradient background.
  image: '',
  line: 'Voice, body & story',
  // a short handwritten note in the hero
  note: 'currently on stage in The Day the Crayons Quit',
};

// "Now" rows, styled like a concert list.
export const now = [
  { when: 'Now', what: 'The Day the Crayons Quit', where: 'Jugaad Co.', role: 'Performer' },
  { when: 'Since 2020', what: 'Voice faculty', where: 'Azim Premji University, Bangalore', role: 'Teaching' },
  { when: 'Since 2019', what: 'Citylamps', where: 'Bangalore', role: 'Co-founder, performer' },
  { when: 'Since 2018', what: 'Songs of Sleep', where: 'Lullabies from across India', role: 'Singer, curator' },
];

export const feature = {
  title: 'Songs of Sleep',
  text: 'An intimate concert of lullabies from across India, inviting listeners to put their worries to bed for a while. Streamed live from Bangalore in 3D binaural audio.',
  image: '/media/songs-of-sleep.webp',
  link: 'https://nnik.in/works/songs-of-sleep',
  linkLabel: 'Watch & listen',
};

export const about = [
  'Deepthi Bhaskar is a Bangalore-based singer, performer and facilitator. A Carnatic classical vocalist with over 15 years of training and performance, she has worked in playback theatre and as a theatre musician since 2011. Her work explores non-normative, fragmented storytelling, creating dreamscapes from text, body and sound.',
  'She trained in Carnatic vocals under Smt. Rukmanamma, Vidwan Sri. Neelakantha Acharya and, currently, Vidushi Smt. Srividya Ramanath, and studies contemporary jazz vocals with Anubha Kaul at the Goa Jazz Academy. She teaches voice as visiting faculty at Azim Premji University.',
];

// Featured work cards (image grid, like a releases grid)
export const featured = [
  { title: 'Songs of Sleep', kind: 'Lullaby concert · 3D binaural audio', year: '2020', image: '/media/songs-of-sleep-poster.jpg', link: 'https://nnik.in/works/songs-of-sleep' },
  { title: 'Strange Undertones', kind: 'Carnatic vocals · 16-channel sound installation', year: '2023', image: '/media/strange-undertones.webp', link: 'https://nnik.in/works/strange-undertones' },
  { title: 'The Day the Crayons Quit', kind: 'Theatre for young audiences · Jugaad Co.', year: 'Now', image: '', link: '#theatre' },
];

export const music = [
  { title: 'Songs of Sleep', detail: 'Singer & curator', years: '2018 – present' },
  { title: 'Strange Undertones', detail: 'Carnatic vocals & music consultant · Arts House, Melbourne', years: '2023' },
  { title: 'Ceremony of Longing', detail: 'Vocal coach', years: '2022' },
  { title: 'Amma Makkalu Yellinda Bartaare', detail: 'Music design', years: '2021' },
  { title: 'Urban Folk Project', detail: 'Singer', years: '2018 – 2019' },
  { title: 'The Incredible Mullah Nasruddin', detail: 'Sound design · Aha Productions', years: '2014 – 2016' },
];

export const theatre = [
  { year: 'Now', title: 'The Day the Crayons Quit', company: 'Jugaad Co.', role: 'Performer', kind: 'perform' },
  { year: '2019 –', title: 'Citylamps', company: 'Bangalore', role: 'Co-founder, performer', kind: 'perform' },
  { year: '2018 – 19', title: 'Remember Remember', company: 'Tahatto', role: 'Performer, musician', kind: 'music' },
  { year: '2017 – 19', title: 'Katharsis Productions', company: 'Bangalore', role: 'Performer, production manager', kind: 'perform' },
  { year: '2017', title: 'I*', company: 'Visual Respiration', role: 'Performer', kind: 'perform' },
  { year: '2017', title: 'Katha Ghera Productions', company: 'Nepal', role: 'Performer', kind: 'perform' },
  { year: '2011 – 18', title: 'The Actors Collective', company: 'Bangalore', role: 'Performer', kind: 'perform' },
  { year: '2010 – 15', title: "Script People's Theatre", company: 'Playback theatre', role: 'Facilitator, performer', kind: 'facilitate' },
];

export const workshops = {
  intro:
    'Deepthi leads sessions in voice, theatre, playback theatre and Theatre of the Oppressed for students, educators and communities.',
  offers: ['Voice & Carnatic vocals', 'Theatre for schools', 'Playback theatre', 'Theatre of the Oppressed', 'Listening Hour'],
  credentials:
    'Certified playback theatre practitioner (Script People’s Theatre) · Theatre of the Oppressed facilitator · Listening Hour guide, trained by Jonathan Fox.',
  taught:
    'Azim Premji University · Freedom International School · Lawrence School · National Public School · Kumarans Public School · Geetanjali Harmonica Institute of Music',
};

// The three circles of her practice (drawn as a hand-made Venn diagram)
export const practice = {
  voice: ['Carnatic vocals', 'Jazz vocals', 'Songs of Sleep'],
  body: ['Stage performance', 'Devised theatre', 'Theatre for young audiences'],
  story: ['Playback theatre', 'Theatre of the Oppressed', 'Listening Hour'],
  quote: 'creating dreamscapes from text, body and sound',
};

export const marquee = ['Singer', 'Performer', 'Facilitator', 'Carnatic vocals', 'Playback theatre', 'Songs of Sleep', 'Voice teacher'];

// All site text lives here, so it can be edited without touching the layout.
// Drafted from Deepthi's CV (Dec 2026). Edit freely.

export const site = {
  name: 'Deepthi Bhaskar',
  roles: 'Voice teacher · Singer · Performer',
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
  line: 'Sing, listen & learn',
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
  // Origin story from Open Magazine, "Sing Me to Sleep" (Akhila Krishnamurthy, July 2021)
  text: 'An intimate concert of lullabies from across India, inviting listeners to put their worries to bed for a while. Deepthi and Akash Narendran began collecting lullabies in December 2018 and first sang the set at My Bodhi Tree, Bangalore, in 2019, where listeners were welcome to stretch out and drift off. It has since been streamed live in 3D binaural audio.',
  press: { label: 'Read “Sing Me to Sleep”, Open Magazine', url: 'https://openthemagazine.com/feature/sing-me-to-sleep' },
  image: '/media/songs-of-sleep.webp',
  link: 'https://nnik.in/works/songs-of-sleep',
  linkLabel: 'Watch & listen',
};

export const about = [
  // Facts from her CV, Open Magazine (2021), Pickle Factory (2025), BIC (2025) and TheatreRoom (2024).
  'Deepthi Bhaskar is a voice teacher, singer and performer based in Bengaluru. Her work moves between voice, body and story: Carnatic music, which she has studied and performed for over fifteen years; devised and physical theatre; and playback theatre, where an audience’s own stories are improvised back to them on the spot.',
  'She teaches voice as visiting faculty at Azim Premji University, and leads sessions in singing, theatre, playback theatre and Theatre of the Oppressed for schools, educators and communities. With Akash Narendran she co-founded the theatre group Citylamps and Songs of Sleep, a concert of lullabies from across India.',
  'On stage she has worked with Tahatto, The Actors Collective, Jugaad Co. and the Luxembourg dance company AWA, and she makes music and sound for theatre and movement, from First Drop Theatre’s Crossing Over to Strange Undertones at Arts House, Melbourne. She trained in Carnatic vocals under Smt. Rukmanamma, Vidwan Sri. Neelakantha Acharya and Vidushi Smt. Srividya Ramanath, and studies jazz vocals with Anubha Kaul at the Goa Jazz Academy.',
];

// Featured work cards (image grid, like a releases grid)
export const featured = [
  // All gallery thumbnails share one size (3:2). image: '' shows a sky gradient.
  { title: 'Strange Undertones', kind: 'Carnatic vocals · 16-channel sound installation', year: '2023', image: '/media/strange-undertones.webp', link: 'https://nnik.in/works/strange-undertones' },
  { title: 'Songs of Sleep', kind: 'Lullaby concert · singer & curator', year: '2020', image: '/media/songs-of-sleep-poster.jpg', link: 'https://nnik.in/works/songs-of-sleep' },
  { title: 'Crossing Over', kind: 'Music & sound design · First Drop Theatre', year: '2024', image: '', link: 'https://theatreroom.medium.com/crossing-over-first-drop-theatres-anthology-turns-the-spotlight-on-palliative-care-9a9b8d0e3fe4' },
  { title: 'The Day the Crayons Quit', kind: 'Theatre for young audiences · Jugaad Co.', year: 'Now', image: '', link: '#work' },
];

// Theatre & music, one list, newest first. kind sets the filter: 'theatre' | 'music' | 'facilitate'.
// Sources (Dec 2026): Bangalore International Centre listing, TheatreRoom on Medium, Pickle Factory, Star of Mysore, Citizen Matters, BLF.
export const work = [
  { year: 'Now', title: 'The Day the Crayons Quit', company: 'Jugaad Co.', role: 'Performer', kind: 'theatre', link: 'https://starofmysore.com/the-must-watch-childrens-play-comes-to-mysuru/' },
  { year: '2025', title: 'Shoot the Cameraman', company: 'AWA · As We Are (Luxembourg), Bangalore show', role: 'Guest performer', kind: 'theatre', link: 'https://picklefactory.in/programmes/2024-2025/s5-holding-space/s5-as-we-are/' },
  { year: '2025', title: 'Spiralling into Desire', company: 'Bangalore International Centre', role: 'Sound · movement and video work', kind: 'music', link: 'https://bangalore.explocity.com/events-in-bangalore/spiralling-into-desire-a-movement-x-video-exploration-of-how-we-hold-desire-in-our-bodies-for-ages-16/' },
  { year: '2024', title: 'Crossing Over', company: 'First Drop Theatre', role: 'Music, sound design & vocals', kind: 'music', link: 'https://theatreroom.medium.com/crossing-over-first-drop-theatres-anthology-turns-the-spotlight-on-palliative-care-9a9b8d0e3fe4' },
  { year: '2023', title: 'Bangalore Literature Festival', company: 'Bengaluru', role: 'Featured artist', kind: 'music', link: 'https://bangaloreliteraturefestival.org/participant/deepthi-bhaskar/' },
  { year: '2023', title: 'Strange Undertones', company: 'Arts House, Melbourne', role: 'Carnatic vocals & music consultant', kind: 'music', link: 'https://nnik.in/works/strange-undertones' },
  { year: '2022', title: 'Ceremony of Longing', company: '', role: 'Vocal coach', kind: 'music' },
  { year: '2021', title: 'Amma Makkalu Yellinda Bartaare', company: '', role: 'Music design', kind: 'music' },
  { year: '2019 –', title: 'Citylamps', company: 'Bangalore', role: 'Co-founder, performer', kind: 'theatre' },
  { year: '2018 – 19', title: 'Remember Remember', company: 'Tahatto', role: 'Performer, musician', kind: 'theatre', link: 'https://citizenmatters.in/theatre-review-remember-remember-by-tahatto-12-oct-17/' },
  { year: '2018 – 19', title: 'Urban Folk Project', company: '', role: 'Singer', kind: 'music' },
  { year: '2017 – 19', title: 'Katharsis Productions', company: 'Bangalore', role: 'Performer, production manager', kind: 'theatre' },
  { year: '2017', title: 'I*', company: 'Visual Respiration', role: 'Performer', kind: 'theatre' },
  { year: '2017', title: 'Katha Ghera Productions', company: 'Nepal', role: 'Performer', kind: 'theatre' },
  { year: '2014 – 16', title: 'The Incredible Mullah Nasruddin', company: 'Aha Productions', role: 'Sound design', kind: 'music' },
  { year: '2011 – 18', title: 'The Actors Collective', company: 'Bangalore', role: 'Performer', kind: 'theatre' },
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
  // three circles of what she teaches (labels match the hero: sing, listen & learn)
  voice: ['Carnatic vocals', 'Jazz & contemporary', 'Lullabies'],
  body: ['Playback theatre', 'Theatre of the Oppressed', 'Listening Hour'],
  story: ['One-to-one online', 'Azim Premji University', 'Schools & groups'],
  labels: ['sing', 'listen', 'learn'],
  quote: 'creating dreamscapes from text, body and sound',
};

export const marquee = ['Singer', 'Performer', 'Facilitator', 'Carnatic vocals', 'Playback theatre', 'Songs of Sleep', 'Voice teacher'];

// Press and listings about her work (found online, Dec 2026). Shown as "elsewhere" before the contact section.
export const press = [
  { source: 'Open Magazine', title: 'Sing Me to Sleep: on Songs of Sleep', date: 'July 2021', url: 'https://openthemagazine.com/feature/sing-me-to-sleep' },
  { source: 'TheatreRoom', title: 'Crossing Over: First Drop Theatre’s anthology on palliative care', date: 'April 2024', url: 'https://theatreroom.medium.com/crossing-over-first-drop-theatres-anthology-turns-the-spotlight-on-palliative-care-9a9b8d0e3fe4' },
  { source: 'Pickle Factory', title: 'AWA / As We Are: Shoot the Cameraman, Bangalore', date: 'February 2025', url: 'https://picklefactory.in/programmes/2024-2025/s5-holding-space/s5-as-we-are/' },
  { source: 'Bangalore International Centre', title: 'Spiralling into Desire', date: 'February 2025', url: 'https://bangalore.explocity.com/events-in-bangalore/spiralling-into-desire-a-movement-x-video-exploration-of-how-we-hold-desire-in-our-bodies-for-ages-16/' },
  { source: 'Bangalore Literature Festival', title: 'Artist page', date: '2023', url: 'https://bangaloreliteraturefestival.org/participant/deepthi-bhaskar/' },
  { source: 'Citizen Matters', title: 'Review: Remember Remember by Tahatto', date: 'October 2017', url: 'https://citizenmatters.in/theatre-review-remember-remember-by-tahatto-12-oct-17/' },
  { source: 'Star of Mysore', title: 'The Day the Crayons Quit comes to Mysuru', date: 'October 2022', url: 'https://starofmysore.com/the-must-watch-childrens-play-comes-to-mysuru/' },
];

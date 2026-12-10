// Online singing lessons page (/lessons). DRAFT: packages, durations and fees are placeholders for Deepthi to confirm.
//
// Booking: the on-page form (#book) sends a booking request by email. Payment is completed over email for now.
// Later, each package can carry two links:
//   book: a scheduling link (e.g. Cal.com or Calendly event) where the student picks a time
//   pay:  a payment link (e.g. Razorpay Payment Page, which takes UPI and Indian cards; or Stripe Payment Link for international students)
// While both are empty, the button opens an email enquiry with the package name filled in.

export const lessons = {
  title: 'singing lessons',
  intro:
    'One-to-one voice lessons online, for beginners and for singers who want to go deeper. Lessons draw on Carnatic training, contemporary and jazz vocals, and years of voice work with actors and students.',
  for: ['Complete beginners', 'Carnatic students', 'Actors & speakers', 'Singers coming back to singing'],
  where: 'All lessons are one-to-one · online over video call · Bengaluru in person on request',
};

export const steps = [
  ['Choose', 'Pick a single lesson, a package or a course below.'],
  ['Book', 'Send your preferred days and times with the booking form.'],
  ['Pay', 'Deepthi confirms your slot by email and sends the payment details.'],
];

export const payNote = 'Online payment is coming soon. For now, to complete payment, write to';

// price: '' shows "Fee on request" until a fee is set, e.g. price: '₹2,000'
export const packages = [
  { name: 'First lesson', length: '30 min', count: '1 lesson', note: 'Meet, warm up together and talk about what you want from your voice.', price: '', book: '', pay: '' },
  { name: 'Single lesson', length: '60 min', count: '1 lesson', note: 'A full lesson on breath, tone, pitch and repertoire of your choice.', price: '', book: '', pay: '' },
  { name: 'One month', length: '60 min', count: '4 lessons', note: 'One lesson a week for a month, with notes and recordings to sing along with between sessions.', price: '', book: '', pay: '', featured: true },
  { name: 'Two months', length: '60 min', count: '8 lessons', note: 'Two months of weekly lessons for steady, lasting progress.', price: '', book: '', pay: '' },
];

export const courses = [
  { name: 'Carnatic foundations', length: '8 weeks · one-to-one', note: 'Sruti, swaras, sarali and janta varisai, and your first songs.', price: '', book: '', pay: '' },
  { name: 'Voice for the stage', length: '6 weeks · one-to-one', note: 'Breath, resonance and projection for actors, speakers and teachers.', price: '', book: '', pay: '' },
  { name: 'Lullabies from across India', length: '4 weeks · one-to-one', note: 'Learn and sing lullabies in many languages, from the Songs of Sleep collection.', price: '', book: '', pay: '' },
];

export const faq = [
  ['What do I need?', 'A quiet room, headphones and a phone or laptop with a camera. A tanpura app helps; we will set one up in the first lesson.'],
  ['Can I reschedule?', 'Yes. Write ahead of time and we will find another slot.'],
  ['Do you teach groups or children?', 'Write with their age and experience and we will see what suits them.'],
];

// Reduced rates, shown like a transit fare table (regular / reduced). Edit freely.
export const reduced = {
  title: 'queer discount',
  text: 'Queer and trans students pay a reduced rate on every lesson, package and course. Just tick the box when you book. No questions asked.',
};

// Weekly availability grid shown before booking. DRAFT hours: Deepthi to set her real ones.
// Times are in India time (IST); visitors also see them converted to their own time zone.
// List the start times (24h) that are open each day. Leave a day empty if closed.
export const availability = {
  updated: '10 Dec 2026',
  hours: ['07:00', '08:00', '10:00', '11:00', '16:00', '17:00', '18:00', '19:00'],
  open: {
    Mon: ['07:00', '08:00', '17:00', '18:00'],
    Tue: ['07:00', '08:00', '17:00', '18:00', '19:00'],
    Wed: ['10:00', '11:00', '17:00'],
    Thu: ['07:00', '08:00', '17:00', '18:00'],
    Fri: ['10:00', '11:00', '16:00'],
    Sat: ['10:00', '11:00', '16:00', '17:00'],
    Sun: [],
  },
};

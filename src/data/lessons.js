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
  ['Choose', 'Pick a single lesson, a package or a course.'],
  ['Book', 'Send your preferred days and times with the booking form.'],
  ['Confirm', 'Deepthi confirms every lesson herself by email, and sends the payment details.'],
];

export const payNote = 'Online payment is coming soon. For now, Deepthi sends the payment details by email when she confirms your lesson.';
// Shown beside the booking form and in the FAQ: a request or a payment never locks a slot on its own.
export const confirmNote = 'Booking or paying does not lock a slot. Deepthi checks and confirms every lesson personally by email. If a time no longer works, she will suggest another.';

// Fees differ for students in India and outside India. The page picks the region from the visitor's
// location (Vercel IP country via /api/where, else their time zone) and shows only that price.
// Booking emails include "Location: <country code>" so Deepthi knows which fee applies.

// price: { india, abroad }. An empty value shows "Fee on request", e.g. price: { india: '₹2,000', abroad: '€40' }
export const packages = [
  { name: 'First lesson', length: '30 min', count: '1 lesson', note: 'Meet, warm up together and talk about what you want from your voice.', price: { india: '', abroad: '' }, book: '', pay: '' },
  { name: 'Single lesson', length: '60 min', count: '1 lesson', note: 'A full lesson on breath, tone, pitch and repertoire of your choice.', price: { india: '', abroad: '' }, book: '', pay: '' },
  { name: 'One month', length: '60 min', count: '4 lessons', note: 'One lesson a week for a month, with notes and recordings to sing along with between sessions.', price: { india: '', abroad: '' }, book: '', pay: '', featured: true },
  { name: 'Two months', length: '60 min', count: '8 lessons', note: 'Two months of weekly lessons for steady, lasting progress.', price: { india: '', abroad: '' }, book: '', pay: '' },
];

export const courses = [
  { name: 'Carnatic foundations', length: '8 weeks · one-to-one', note: 'Sruti, swaras, sarali and janta varisai, and your first songs.', price: { india: '', abroad: '' }, book: '', pay: '' },
  { name: 'Voice for the stage', length: '6 weeks · one-to-one', note: 'Breath, resonance and projection for actors, speakers and teachers.', price: { india: '', abroad: '' }, book: '', pay: '' },
  { name: 'Lullabies from across India', length: '4 weeks · one-to-one', note: 'Learn and sing lullabies in many languages, from the Songs of Sleep collection.', price: { india: '', abroad: '' }, book: '', pay: '' },
];

export const faq = [
  ['What do I need?', 'A quiet room, headphones and a phone or laptop with a camera. A tanpura app helps; we will set one up in the first lesson.'],
  ['Is my lesson booked once I pay?', 'Not yet. Deepthi confirms every lesson herself by email, even after booking and paying. If the time no longer works, she will suggest another.'],
  ['Can I reschedule?', 'Yes. Write ahead of time and we will find another slot.'],
  ['Do you teach groups or children?', 'Write with their age and experience and we will see what suits them.'],
];

// Reduced rates, shown like a transit fare table (regular / reduced). Edit freely.
export const reduced = {
  title: 'queer discount',
  text: 'Queer and trans students pay a reduced rate on every lesson, package and course. Just tick the box when you book. No questions asked.',
};

// Availability. LIVE: the lessons page reads free/busy from Deepthi's Google Calendar through /api/availability
// (set GCAL_ICS_URL on Vercel to the calendar's "Secret address in iCal format"). Only free/busy is shown,
// 09:00 to 21:00 India time, for the next two weeks. Event details never reach the page.
// FALLBACK (until the calendar is connected, or if it can't be read): this usual week, start times in IST, 09:00 to 20:00.
export const availability = {
  open: {
    Mon: ['10:00', '11:00', '17:00', '18:00'],
    Tue: ['10:00', '11:00', '17:00', '18:00', '19:00'],
    Wed: ['10:00', '11:00', '17:00'],
    Thu: ['10:00', '11:00', '17:00', '18:00'],
    Fri: ['10:00', '11:00', '16:00'],
    Sat: ['10:00', '11:00', '16:00', '17:00'],
    Sun: [],
  },
};

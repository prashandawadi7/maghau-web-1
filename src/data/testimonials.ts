export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  rating: number;
}

/**
 * Fictional placeholder testimonials for a pre-launch platform — clearly
 * generic personas (first name + last initial, common local role
 * descriptions), not quotes attributed to real, identifiable people.
 * Replace with real customer testimonials once MAGHAU has real orders.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "I was skeptical about 15-minute delivery actually working in Bharatpur, but MAGHAU delivered groceries to my hostel faster than I expected. Genuinely useful for late-night study sessions.",
    name: "Sujata R.",
    role: "College student, Bharatpur-10",
    initials: "SR",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Running a small shop, I was worried about competing with bigger stores. Partnering with MAGHAU let me reach customers I'd never have gotten otherwise.",
    name: "Bikash T.",
    role: "Local store owner",
    initials: "BT",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "The live order tracking is what sold me. I can actually see the rider approaching instead of just guessing when my order will show up.",
    name: "Anjali K.",
    role: "Working professional",
    initials: "AK",
    rating: 4,
  },
];

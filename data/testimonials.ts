export type Testimonial = { quote: string; name: string; trip: string; sample: boolean };

/**
 * SAMPLE CONTENT. These are layout placeholders, not real customers.
 * Replace with genuine reviews (with permission) and set sample: false.
 * They are never added to structured data.
 */
export const testimonials: Testimonial[] = [
  { quote: "Use this space for a guest's own words about their houseboat stay, their driver or how the plan was changed for them.", name: "Guest name", trip: "Srinagar, Gulmarg & Pahalgam Tour", sample: true },
  { quote: "A family review works well here: who travelled, what the children enjoyed and how the pace felt for grandparents.", name: "Guest name", trip: "Kashmir Family Tour", sample: true },
  { quote: "A winter guest could describe the snow in Gulmarg, their first ski lesson and how warm the hotel was.", name: "Guest name", trip: "Kashmir Winter Tour", sample: true },
];

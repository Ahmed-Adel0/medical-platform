export type Testimonial = {
  id: string;
  name: string;
  message: string;
  rating: number;
  created_at: string;
};

export type AddTestimonialPayload = {
  name: string;
  rating: number;
  message: string;
};
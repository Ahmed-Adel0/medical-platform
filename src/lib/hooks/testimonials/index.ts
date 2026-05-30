// Export only the client hook here to avoid pulling server-only hooks into client bundles.
export { useAddTestimonial } from './use-add-testimonial';

// Note: `useGetTestimonials` is a server-oriented helper. Import it directly from
// `./use-get-testimonials` in server components to avoid bundling server-only APIs
// (like `next/headers`) into client code.

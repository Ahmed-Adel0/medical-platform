import React from 'react';
import TestimonialForm from './_components/testimonial-form';
import TestimonialTitle from './_components/testimonial-title';

export default function page() {
  return (
    <main className="grid grid-cols-1 md:grid-cols-12 bg-[#EAF4FB] min-h-screen">
        {/* Title */}
      <section className="col-span-12 lg:col-span-5 ">
        <TestimonialTitle />
      </section>

 {/* Form */}
      <section className="col-span-12 lg:col-span-7 p-10">
        <TestimonialForm />
      </section>
    </main>
  );
}

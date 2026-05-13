import Hero from './_components/hero/Hero';
import { Testimonials } from './_components/testimonials';
import { DoctorProfile } from './_components/doctor-profile';

export default function Home() {
  return (
    <main>
      <Hero />
      <DoctorProfile />
      <Testimonials />
    </main>
  );
}
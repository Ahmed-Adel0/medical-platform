import Hero from './_components/hero/Hero';
import { Testimonials } from './_components/testimonials';
import { DoctorProfile } from './_components/doctor-profile';
import HomeFAQ from './_components/home-faq';
import Booking from './_components/form/Booking';

export default function Home() {
  return (
    <main>
      <Hero />
      <DoctorProfile />
      <Testimonials />
      <HomeFAQ />
      <Booking />
    </main>
  );
}
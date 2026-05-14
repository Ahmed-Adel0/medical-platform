import Hero from './_components/hero/Hero';
import { Testimonials } from './_components/testimonials';
import { DoctorProfile } from './_components/doctor-profile';
import Booking from './_components/form/Booking';
import HomeFAQ from './_components/testimonials/home-faq';
import HomeServices from './services/home-services';

export default function Home() {
  return (
    <main>
      <Hero />
      <DoctorProfile />
      <HomeServices />
      <Testimonials />
      <HomeFAQ />
      <Booking />
    </main>
  );
}
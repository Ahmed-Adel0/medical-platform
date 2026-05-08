import React from 'react';
import FAQHero from './_components/faq-hero';
import FaqList from './_components/faq-list';
import FAQContact from './_components/faq-contact';


export default function page() {
  return (
    <main>
      <FAQHero />
      <FaqList />
      <FAQContact />
    </main>
  );
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  'General',
  'Appointments',
  'Emergency',
];

const FAQ_ITEMS: Omit<FAQItem, 'id'>[] = [
  //  General
  {
    category: 'General',
    question: 'What services does your medical center provide?',
    answer:
      'We offer a comprehensive range of services including primary care, specialist consultations, diagnostic imaging, laboratory testing, preventive care, chronic disease management, and minor surgical procedures. Our multidisciplinary team ensures you receive coordinated, patient-centered care under one roof.',
  },
  {
    category: 'General',
    question: "What are your clinic's working hours?",
    answer:
      'Our clinic is open Saturday through Thursday from 8:00 AM to 9:00 PM, and Friday from 10:00 AM to 6:00 PM. Emergency services are available 24/7. Holiday hours may vary — please check our website or call reception for updates.',
  },
  {
    category: 'General',
    question: 'Do I need a referral to see a specialist?',
    answer:
      'For most specialist consultations, a referral from your primary care physician is recommended but not always required. Some specialties such as dermatology and ophthalmology accept direct bookings. Contact our reception team and they will guide you to the right pathway.',
  },
  {
    category: 'General',
    question: 'Is the clinic accessible for patients with disabilities?',
    answer:
      'Yes. Our facility is fully wheelchair accessible with dedicated parking spaces, ramps, wide corridors, accessible restrooms, and elevators. We also offer sign-language interpretation services upon prior request. Please inform us of any specific needs when booking your appointment.',
  },

  //  Appointments
  {
    category: 'Appointments',
    question: 'How can I book an appointment?',
    answer:
      'You can book an appointment through our online patient portal, by calling our reception at the number listed on the Contact page, or by visiting the clinic in person. Online booking is available 24/7 and you will receive an instant confirmation via email or SMS.',
  },
  {
    category: 'Appointments',
    question: 'How early should I arrive before my appointment?',
    answer:
      'We recommend arriving at least 15 minutes before your scheduled appointment, especially for first visits. This allows time for registration, insurance verification, and completing any required intake forms without feeling rushed.',
  },
  {
    category: 'Appointments',
    question: 'What is your cancellation and rescheduling policy?',
    answer:
      'We kindly ask that you cancel or reschedule at least 24 hours in advance so we can offer the slot to another patient. Cancellations made less than 24 hours before the appointment may incur a late-cancellation fee. You can manage your appointments through the patient portal or by calling reception.',
  },
  {
    category: 'Appointments',
    question: 'Do you offer telemedicine or virtual consultations?',
    answer:
      'Yes. We offer secure video consultations for follow-up visits, prescription renewals, and non-emergency concerns. Virtual appointments are available on the same days as in-person visits. You will need a stable internet connection and a device with a camera and microphone.',
  },
  {
    category: 'Medications',
    question: 'What should I do if I miss a dose of my medication?',
    answer:
      'If you miss a dose, take it as soon as you remember — unless it is almost time for your next scheduled dose. In that case, skip the missed dose and continue your regular schedule. Never double up doses. If you are unsure, contact your pharmacist or physician for guidance specific to your medication.',
  },
  {
    category: 'Medications',
    question: 'Can I bring my own medications from home to the clinic?',
    answer:
      'Yes. We encourage patients to bring all current medications, including over-the-counter drugs and supplements, to every visit. This helps our physicians perform an accurate medication review, avoid harmful drug interactions, and update your records.',
  },
  {
    category: 'Medications',
    question: 'Are generic medications available and are they safe?',
    answer:
      'Generic medications contain the same active ingredients, dosage, and strength as their brand-name counterparts and are approved by regulatory authorities for safety and efficacy. They are typically more affordable. Your doctor or pharmacist can advise whether a generic alternative is appropriate for your treatment.',
  },

  //  Emergency
  {
    category: 'Emergency',
    question: 'What should I do in a medical emergency?',
    answer:
      'Call emergency services (911 or your local emergency number) immediately for life-threatening situations such as chest pain, difficulty breathing, stroke symptoms, severe bleeding, or loss of consciousness. Do not drive yourself to the hospital. Our emergency department is available 24/7 for critical cases.',
  },
  {
    category: 'Emergency',
    question: 'What are the warning signs of a stroke?',
    answer:
      'Remember the acronym FAST: Face drooping, Arm weakness, Speech difficulty, Time to call emergency services. Other signs include sudden severe headache, vision problems, and loss of balance. Stroke is a medical emergency — every minute counts. Call emergency services immediately.',
  },
  {
    category: 'Emergency',
    question: 'When should I go to the ER versus an urgent care clinic?',
    answer:
      'Visit the ER for life-threatening emergencies: chest pain, difficulty breathing, severe allergic reactions, major injuries, or altered consciousness. Urgent care is appropriate for non-life-threatening issues that cannot wait for a regular appointment, such as minor fractures, infections, or high fever. When in doubt, call us and we will advise you.',
  },
];

export const faqItem: FAQItem[] = FAQ_ITEMS.map((item, index) => ({
  ...item,
  id: index + 1,
}));

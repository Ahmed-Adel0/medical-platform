export type FAQItem = {
  id: number;
  question: string;
  answer: string;
  category: FAQCategory;
};

export type FAQCategory =
  | 'General'
  | 'Appointments'
  | 'Medications'
  | 'Insurance & Billing'
  | 'Emergency'
  | 'Patient Records';

export const FAQ_CATEGORIES: FAQCategory[] = [
  'General',
  'Appointments',
  'Medications',
  'Insurance & Billing',
  'Emergency',
  'Patient Records',
];

export const FAQ_ITEMS: FAQItem[] = [
  // ── General ──────────────────────────────────────────────────────────────
  {
    id: 1,
    category: 'General',
    question: 'What services does your medical center provide?',
    answer:
      'We offer a comprehensive range of services including primary care, specialist consultations, diagnostic imaging, laboratory testing, preventive care, chronic disease management, and minor surgical procedures. Our multidisciplinary team ensures you receive coordinated, patient-centered care under one roof.',
  },
  {
    id: 2,
    category: 'General',
    question: "What are your clinic's working hours?",
    answer:
      'Our clinic is open Saturday through Thursday from 8:00 AM to 9:00 PM, and Friday from 10:00 AM to 6:00 PM. Emergency services are available 24/7. Holiday hours may vary — please check our website or call reception for updates.',
  },
  {
    id: 3,
    category: 'General',
    question: 'Do I need a referral to see a specialist?',
    answer:
      'For most specialist consultations, a referral from your primary care physician is recommended but not always required. Some specialties such as dermatology and ophthalmology accept direct bookings. Contact our reception team and they will guide you to the right pathway.',
  },
  {
    id: 4,
    category: 'General',
    question: 'Is the clinic accessible for patients with disabilities?',
    answer:
      'Yes. Our facility is fully wheelchair accessible with dedicated parking spaces, ramps, wide corridors, accessible restrooms, and elevators. We also offer sign-language interpretation services upon prior request. Please inform us of any specific needs when booking your appointment.',
  },

  // ── Appointments ─────────────────────────────────────────────────────────
  {
    id: 5,
    category: 'Appointments',
    question: 'How can I book an appointment?',
    answer:
      'You can book an appointment through our online patient portal, by calling our reception at the number listed on the Contact page, or by visiting the clinic in person. Online booking is available 24/7 and you will receive an instant confirmation via email or SMS.',
  },
  {
    id: 6,
    category: 'Appointments',
    question: 'How early should I arrive before my appointment?',
    answer:
      'We recommend arriving at least 15 minutes before your scheduled appointment, especially for first visits. This allows time for registration, insurance verification, and completing any required intake forms without feeling rushed.',
  },
  {
    id: 7,
    category: 'Appointments',
    question: 'What is your cancellation and rescheduling policy?',
    answer:
      'We kindly ask that you cancel or reschedule at least 24 hours in advance so we can offer the slot to another patient. Cancellations made less than 24 hours before the appointment may incur a late-cancellation fee. You can manage your appointments through the patient portal or by calling reception.',
  },
  {
    id: 8,
    category: 'Appointments',
    question: 'Do you offer telemedicine or virtual consultations?',
    answer:
      'Yes. We offer secure video consultations for follow-up visits, prescription renewals, and non-emergency concerns. Virtual appointments are available on the same days as in-person visits. You will need a stable internet connection and a device with a camera and microphone.',
  },

  // ── Medications ──────────────────────────────────────────────────────────
  {
    id: 9,
    category: 'Medications',
    question: 'How do I request a prescription refill?',
    answer:
      'Prescription refills can be requested through the patient portal, by calling our pharmacy line, or by asking your doctor during a consultation. Please allow 48–72 hours for processing. For controlled substances, an in-person visit or telemedicine consultation may be required.',
  },
  {
    id: 10,
    category: 'Medications',
    question: 'What should I do if I miss a dose of my medication?',
    answer:
      'If you miss a dose, take it as soon as you remember — unless it is almost time for your next scheduled dose. In that case, skip the missed dose and continue your regular schedule. Never double up doses. If you are unsure, contact your pharmacist or physician for guidance specific to your medication.',
  },
  {
    id: 11,
    category: 'Medications',
    question: 'Can I bring my own medications from home to the clinic?',
    answer:
      'Yes. We encourage patients to bring all current medications, including over-the-counter drugs and supplements, to every visit. This helps our physicians perform an accurate medication review, avoid harmful drug interactions, and update your records.',
  },
  {
    id: 12,
    category: 'Medications',
    question: 'Are generic medications available and are they safe?',
    answer:
      'Generic medications contain the same active ingredients, dosage, and strength as their brand-name counterparts and are approved by regulatory authorities for safety and efficacy. They are typically more affordable. Your doctor or pharmacist can advise whether a generic alternative is appropriate for your treatment.',
  },

  // ── Insurance & Billing ──────────────────────────────────────────────────
  {
    id: 13,
    category: 'Insurance & Billing',
    question: 'Which insurance providers do you accept?',
    answer:
      'We work with a wide network of insurance providers. Please contact our billing department or check the Insurance page on our website for the full list of accepted plans. If your provider is not listed, our team can help you understand your out-of-pocket options.',
  },
  {
    id: 14,
    category: 'Insurance & Billing',
    question: 'What payment methods do you accept?',
    answer:
      'We accept cash, all major credit and debit cards, bank transfers, and mobile payment solutions. Payment plans are available for larger bills — speak with our billing team to arrange a suitable schedule.',
  },
  {
    id: 15,
    category: 'Insurance & Billing',
    question: 'How do I get an itemized bill or receipt?',
    answer:
      'Itemized bills and official receipts are available through the patient portal under the Billing section. You can also request a printed copy from our reception desk. For insurance reimbursement purposes, we can provide detailed invoices with diagnosis and procedure codes.',
  },

  // ── Emergency ────────────────────────────────────────────────────────────
  {
    id: 16,
    category: 'Emergency',
    question: 'What should I do in a medical emergency?',
    answer:
      'Call emergency services (911 or your local emergency number) immediately for life-threatening situations such as chest pain, difficulty breathing, stroke symptoms, severe bleeding, or loss of consciousness. Do not drive yourself to the hospital. Our emergency department is available 24/7 for critical cases.',
  },
  {
    id: 17,
    category: 'Emergency',
    question: 'What are the warning signs of a stroke?',
    answer:
      'Remember the acronym FAST: Face drooping, Arm weakness, Speech difficulty, Time to call emergency services. Other signs include sudden severe headache, vision problems, and loss of balance. Stroke is a medical emergency — every minute counts. Call emergency services immediately.',
  },
  {
    id: 18,
    category: 'Emergency',
    question: 'When should I go to the ER versus an urgent care clinic?',
    answer:
      'Visit the ER for life-threatening emergencies: chest pain, difficulty breathing, severe allergic reactions, major injuries, or altered consciousness. Urgent care is appropriate for non-life-threatening issues that cannot wait for a regular appointment, such as minor fractures, infections, or high fever. When in doubt, call us and we will advise you.',
  },

  // ── Patient Records ───────────────────────────────────────────────────────
  {
    id: 19,
    category: 'Patient Records',
    question: 'How can I access my medical records?',
    answer:
      'Your medical records are accessible through our secure patient portal at any time. You can view lab results, visit summaries, imaging reports, and prescription history. To request a full copy of your records for external use, submit a Medical Records Request form available at reception or through the portal.',
  },
  {
    id: 20,
    category: 'Patient Records',
    question: 'How is my personal health information protected?',
    answer:
      'We comply fully with HIPAA and applicable local data-protection regulations. Your health information is stored on encrypted, access-controlled servers. Only authorized healthcare providers involved in your care can access your records. We never share your data with third parties without your explicit written consent.',
  },
  {
    id: 21,
    category: 'Patient Records',
    question: 'Can I share my records with another doctor or hospital?',
    answer:
      "Yes. You can authorize the release of your records to any healthcare provider by completing a Release of Information form. This can be done through the patient portal or at reception. We can send records electronically, by fax, or as a printed copy depending on the receiving provider's preference.",
  },
];

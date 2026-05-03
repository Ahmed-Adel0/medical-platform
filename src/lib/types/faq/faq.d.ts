declare type FAQItem = {
  id: number;
  question: string;
  answer: string;
  category: FAQCategory;
};

declare type FAQCategory =
  | 'General'
  | 'Appointments'
  | 'Medications'
  | 'Insurance & Billing'
  | 'Emergency'
  | 'Patient Records';

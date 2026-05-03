// FAQ items without IDs
const faqItems: Omit<FaqItem, 'id'>[] = [
  {
    question: '',
    answer: '',
  },
  {
    question: '',
    answer: '',
  },
  {
    question: '',
    answer: '',
  },
  {
    question: '',
    answer: '',
  },
  {
    question: '',
    answer: '',
  },
  {
    question: '',
    answer: '',
  },
  {
    question: '',
    answer: '',
  },
  {
    question: '',
    answer: '',
  },
];

// Export final FAQS with IDs
export const FaqItems: FaqItem[] = faqItems.map((item, index) => ({
  ...item,
  id: index + 1,
}));

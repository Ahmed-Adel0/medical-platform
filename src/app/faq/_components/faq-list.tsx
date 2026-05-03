import React, { useState } from 'react'

export default function FaqList() {
    // State
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [search, setSearch] = useState('');

  // Variables
  const items: FaqItem[] = Array.from({ length: 6 }, (_, i) => ({
    question: (`items.${i}.question`),
    answer: (`items.${i}.answer`),
  }));

    const filtered = items.filter(
    (item) =>
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      
    </div>
  )
}

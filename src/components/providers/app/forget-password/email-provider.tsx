'use client';

import { createContext, useState } from 'react';
import type { ReactNode } from 'react';

type EmailContextType = {
  email: string | null;
  emailState: (value: string | null) => void;
};

export const UserEmail = createContext<EmailContextType | null>(null);

export default function UserEmailProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [email, setEmail] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('user-email');
    }

    return null;
  });

  const emailState = (value: string | null) => {
    setEmail(value);

    if (value) {
      sessionStorage.setItem('user-email', value);
    } else {
      sessionStorage.removeItem('user-email');
    }
  };

  return (
    <UserEmail.Provider value={{ email, emailState }}>
      {children}
    </UserEmail.Provider>
  );
}
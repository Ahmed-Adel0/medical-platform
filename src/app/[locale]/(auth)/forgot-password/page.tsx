import React from 'react';
import ForgotPasswordLayout from './_components/forgot-password-layout';

export default function page() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center px-6">
      <div className="w-full md:w-[70%] lg:w-[40%]">
        <ForgotPasswordLayout />
      </div>
    </main>
  );
}

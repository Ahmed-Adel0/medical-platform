'use client';

import { FORGOT_PASSWORD_STEPS } from '@/lib/constants/forgot.constant';
import { ForgotPasswordStep } from '@/lib/types/forgot-password/forgot-password';
import { useState } from 'react';
import ForgotPasswordForm from './forgot-password-form';
import ResetPasswordForm from './reset-password-form';
import VerifyPasswordForm from './verify-password-form';

export default function ForgotPasswordLayout() {
  // State
  const [step, setStep] = useState<ForgotPasswordStep>(
    FORGOT_PASSWORD_STEPS.email,
  );
  // steps to tender components
  const steps = {
    [FORGOT_PASSWORD_STEPS.email]: {
      form: <ForgotPasswordForm setStep={setStep} />,
    },

    [FORGOT_PASSWORD_STEPS.verify]: {
      form: <VerifyPasswordForm setStep={setStep} />,
    },

    [FORGOT_PASSWORD_STEPS.reset]: {
      form: <ResetPasswordForm />,
    },
  };

  return <>{steps[step].form}</>;
}

'use client';

import { useContext, useId } from 'react';

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';

import { UserEmail } from '@/components/providers/app/forget-password/email-provider';
import { useTimer } from '../_hooks/use-timer';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

interface InputOTPWithResendTimerDemoProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

const InputOTPWithResendTimerDemo = ({
  value,
  onChange,
  onBlur,
}: InputOTPWithResendTimerDemoProps) => {
  // Translations
  const t = useTranslations('auth');

  // Context
  const { email } = useContext(UserEmail)!;

  // Hooks
  const id = useId();

  const { resetTimer, timeLeft } = useTimer({
    initialSeconds: 10,
  });

  // TODO: Replace with resend OTP API request
  const forget = () => {
    console.log(email);
  };

  // Functions
  const resendOtp = () => {
    if (!email) {
      toast.error('Something went wrong', {
        duration: 3000,
      });

      return;
    }

    toast.success(t('verifyPassword.new-otp-sent'), {
      duration: 3000,
    });

    forget();

    resetTimer();
  };

  return (
    <div className="mx-auto flex flex-col items-center justify-center space-y-3">
      {/* Input */}
      <div className="flex items-center justify-center gap-8">
        <InputOTP
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          id={id}
          maxLength={6}
        >
          <InputOTPGroup>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <InputOTPSlot key={i} index={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </div>

      {/* Timer */}
      <div className="mx-auto py-6 text-center text-sm font-medium text-gray-500">
        {timeLeft > 0 ? (
          <>
            {t('verifyPassword.request-another-code')}
            <span className={timeLeft < 6 ? 'text-red-500' : 'text-gray-500'}>
              {timeLeft}
            </span>
          </>
        ) : (
          <>
            {t('verifyPassword.otp-notsend')}
            <button
              type="button"
              onClick={resendOtp}
              className="text-blue-600 underline"
            >
              {t('verifyPassword.otp-resend')}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default InputOTPWithResendTimerDemo;

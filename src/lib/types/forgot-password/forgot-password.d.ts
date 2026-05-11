import { FORGOT_PASSWORD_STEPS } from "@/lib/constants/forgot.constant";

// forgot password step type
export type ForgotPasswordStep =
  (typeof FORGOT_PASSWORD_STEPS)[keyof typeof FORGOT_PASSWORD_STEPS];
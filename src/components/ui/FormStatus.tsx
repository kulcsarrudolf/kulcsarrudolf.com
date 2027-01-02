import type { ReactNode } from "react";

interface FormStatusProps {
  tone: "success" | "error";
  children: ReactNode;
}

const TONES: Record<FormStatusProps["tone"], string> = {
  success:
    "bg-green-50 text-green-800 border-green-200 dark:bg-green-950/40 dark:text-green-300 dark:border-green-900",
  error:
    "bg-red-50 text-red-800 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900",
};

/** The line under a form that says whether it was sent. */
const FormStatus = ({ tone, children }: FormStatusProps) => (
  <div role="status" className={`mt-4 p-4 rounded-lg text-center border ${TONES[tone]}`}>
    {children}
  </div>
);

export default FormStatus;

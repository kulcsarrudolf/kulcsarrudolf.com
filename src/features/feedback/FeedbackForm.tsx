import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import FormStatus from "@/components/ui/FormStatus";
import { useTranslation } from "@/i18n/useTranslation";

import { FEEDBACK_QUESTIONS, HONEYPOT } from "./questions";
import { useFeedbackForm } from "./useFeedbackForm";

/** The numbered questions on /feedback, sent without a name or an address. */
const FeedbackForm = () => {
  const { t } = useTranslation();
  const { status, onSubmit } = useFeedbackForm();
  const isSending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-6">
      {FEEDBACK_QUESTIONS.map(({ id, required, rows }, index) => (
        <FormField
          key={id}
          id={id}
          label={`${index + 1}. ${t(`feedback.questions.${id}`)}`}
          required={required}
          requiredMark={required}
          rows={rows}
        />
      ))}

      {/* Nobody sees this one, so only a bot ticks it. */}
      <input type="checkbox" name={HONEYPOT} className="hidden" tabIndex={-1} aria-hidden="true" />

      <Button
        type="submit"
        disabled={isSending}
        className="focus:outline-hidden focus:ring-2 focus:ring-brand focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed dark:focus:ring-brand-dark-accent dark:focus:ring-offset-surface-dark"
      >
        {t(isSending ? "feedback.sending" : "feedback.submit")}
      </Button>

      {status === "success" || status === "error" ? (
        <FormStatus tone={status}>{t(`feedback.${status}`)}</FormStatus>
      ) : null}
    </form>
  );
};

export default FeedbackForm;

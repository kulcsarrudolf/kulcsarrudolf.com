import { Paragraph, Title } from "@/components/ui/typography";
import FeedbackForm from "@/features/feedback/FeedbackForm";
import { useTranslation } from "@/i18n/useTranslation";

export default function FeedbackPage() {
  const { t } = useTranslation();

  return (
    <>
      <Title>{t("feedback.title")}</Title>
      <Paragraph>{t("feedback.description")}</Paragraph>
      <FeedbackForm />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import FeedbackPage from "@/pages/FeedbackPage";

const FEEDBACK_TITLE = "Feedback";
const FEEDBACK_DESCRIPTION =
  "Anonymous feedback for Kulcsar Rudolf from the people who worked with him.";

// Shared by link with the people it is for, so it stays out of search results,
// the sitemap and the navbar.
export const Route = createFileRoute("/feedback")({
  head: () =>
    pageHead({
      title: FEEDBACK_TITLE,
      description: FEEDBACK_DESCRIPTION,
      path: "/feedback",
      noindex: true,
    }),
  component: FeedbackPage,
});

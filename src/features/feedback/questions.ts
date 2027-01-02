/**
 * What /feedback asks, in order. The wording lives in the translations under
 * `feedback.questions`, keyed by `id`.
 */

export interface FeedbackQuestion {
  id: string;
  /** Names the answer in the email, which is in English whatever the page was. */
  emailLabel: string;
  required?: boolean;
  /** Lines in the textarea. Without it, the answer is a single line. */
  rows?: number;
}

export const FEEDBACK_SUBJECT = "New anonymous feedback from kulcsarrudolf.com";

/** Web3Forms' own name for a honeypot: it drops a submission that has it set. */
export const HONEYPOT = "botcheck";

export const FEEDBACK_QUESTIONS: FeedbackQuestion[] = [
  { id: "oneWord", emailLabel: "One word" },
  { id: "helpful", emailLabel: "Most helpful moment", rows: 4 },
  { id: "keep", emailLabel: "Keep doing", required: true, rows: 4 },
  { id: "stop", emailLabel: "Do less of or stop", required: true, rows: 4 },
  { id: "start", emailLabel: "Start doing", required: true, rows: 4 },
  { id: "untold", emailLabel: "Anything untold", rows: 7 },
];

/** The fields to send: the answers given, and nothing about who gave them. */
export function feedbackFields(form: FormData): Record<string, string> {
  const fields: Record<string, string> = { subject: FEEDBACK_SUBJECT };

  for (const { id, emailLabel } of FEEDBACK_QUESTIONS) {
    const answer = String(form.get(id) ?? "").trim();
    if (answer) fields[emailLabel] = answer;
  }
  if (form.has(HONEYPOT)) fields[HONEYPOT] = "true";

  return fields;
}

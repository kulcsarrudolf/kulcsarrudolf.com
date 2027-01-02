import { describe, expect, it } from "vitest";

import { translations } from "@/i18n";

import { FEEDBACK_QUESTIONS, FEEDBACK_SUBJECT, feedbackFields } from "./questions";

const form = (answers: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(answers)) data.append(name, value);
  return data;
};

describe("feedbackFields", () => {
  it("names the answers for the email and leaves the blank ones out", () => {
    expect(feedbackFields(form({ oneWord: " calm ", helpful: "  ", keep: "Reviews" }))).toEqual({
      subject: FEEDBACK_SUBJECT,
      "One word": "calm",
      "Keep doing": "Reviews",
    });
  });

  it("passes on nothing it did not ask for, except a tripped honeypot", () => {
    expect(feedbackFields(form({ email: "jane@example.com", botcheck: "on" }))).toEqual({
      subject: FEEDBACK_SUBJECT,
      botcheck: "true",
    });
  });
});

it("has wording for every question", () => {
  expect(Object.keys(translations.en.feedback.questions)).toEqual(
    FEEDBACK_QUESTIONS.map(({ id }) => id),
  );
});

import { useState, type FormEvent } from "react";

import { submitToWeb3Forms } from "@/lib/web3forms";

import { feedbackFields } from "./questions";

export type FeedbackStatus = "idle" | "sending" | "success" | "error";

export function useFeedbackForm() {
  const [status, setStatus] = useState<FeedbackStatus>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // React clears currentTarget once the handler yields.
    const form = event.currentTarget;
    setStatus("sending");

    const sent = await submitToWeb3Forms(feedbackFields(new FormData(form)));

    if (sent) form.reset();
    setStatus(sent ? "success" : "error");
  };

  return { status, onSubmit };
}

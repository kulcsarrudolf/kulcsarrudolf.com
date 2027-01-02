/**
 * Leaving a message: the rules the contact form and the terminal's
 * `send-message` both follow, and the fields it is delivered as.
 */

import { type SubmitOptions, submitToWeb3Forms } from "./web3forms";

export const CONTACT_SUBJECT = "New message from kulcsarrudolf.com";

export interface ContactMessage {
  name: string;
  email: string;
  website?: string;
  message: string;
  /** The email's subject, which is how a message says where it was written. */
  subject: string;
}

/** Adds `https://` to what looks like an address typed without one. */
export function normalizeWebsite(value: string): string {
  const website = value.trim();
  if (!website || /^https?:\/\//i.test(website)) return website;
  return website.includes(".") || website.includes("/") ? `https://${website}` : website;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Something, an @, something, a dot, something: the check a form field makes. */
export const isValidEmail = (value: string): boolean => EMAIL.test(value.trim());

/** Sends the message. True only when Web3Forms says it arrived; it never throws. */
export const submitContact = (
  message: ContactMessage,
  options: SubmitOptions = {},
): Promise<boolean> =>
  submitToWeb3Forms(
    {
      subject: message.subject,
      name: message.name,
      email: message.email,
      website: normalizeWebsite(message.website ?? ""),
      message: message.message,
    },
    options,
  );

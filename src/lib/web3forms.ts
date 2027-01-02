/**
 * The one request that delivers a form. Web3Forms turns the fields into an
 * email, and is called straight from the browser, so its access key is a
 * public one.
 */

const ENDPOINT = "https://api.web3forms.com/submit";

export interface SubmitOptions {
  accessKey?: string;
  fetch?: typeof fetch;
}

/** Sends the fields. True only when Web3Forms says they arrived; it never throws. */
export async function submitToWeb3Forms(
  fields: Record<string, string>,
  options: SubmitOptions = {},
): Promise<boolean> {
  const accessKey = options.accessKey ?? import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return false;

  const body = new FormData();
  body.append("access_key", accessKey);
  for (const [name, value] of Object.entries(fields)) body.append(name, value);

  try {
    const response = await (options.fetch ?? fetch)(ENDPOINT, { method: "POST", body });
    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

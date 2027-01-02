/**
 * The Content-Security-Policy every response carries. Pure, so the policy can
 * be read and tested without a request.
 *
 * Scripts are the point of it: one runs only if it comes from this origin or
 * carries the nonce minted for the request it was served in, so markup that
 * found its way into a page cannot run anything.
 */

/** A fresh, unguessable value for one response's inline scripts. */
export function createNonce(): string {
  return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
}

interface CspOptions {
  /**
   * The dev server, whose client connects back over a websocket for hot
   * reloading.
   */
  dev?: boolean;
}

export function buildContentSecurityPolicy(nonce: string, { dev = false }: CspOptions = {}) {
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'`,
    // Inline styles stay allowed: React writes `style` attributes, and
    // zimme-zoom adds a <style> element of its own when it is imported.
    "style-src 'self' 'unsafe-inline'",
    // Post images are served from Cloudinary.
    "img-src 'self' data: https://res.cloudinary.com",
    "font-src 'self'",
    // The contact and feedback forms post straight to Web3Forms.
    `connect-src 'self' https://api.web3forms.com${dev ? " ws: wss:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ];

  // Not on the dev server, which also answers plain http to redirect it.
  if (!dev) directives.push("upgrade-insecure-requests");

  return directives.join("; ");
}

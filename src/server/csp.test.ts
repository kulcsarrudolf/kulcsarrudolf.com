import { describe, expect, it } from "vitest";

import { buildContentSecurityPolicy, createNonce } from "./csp";

describe("createNonce", () => {
  it("is 16 random bytes in base64, different every time", () => {
    const first = createNonce();

    expect(atob(first)).toHaveLength(16);
    expect(createNonce()).not.toBe(first);
  });
});

describe("buildContentSecurityPolicy", () => {
  const policy = buildContentSecurityPolicy("abc123");

  it("lets scripts run only from this origin or with the nonce", () => {
    expect(policy).toContain("script-src 'self' 'nonce-abc123';");
  });

  it("never allows inline or evaluated scripts in production", () => {
    const scripts = policy.split("; ").find((directive) => directive.startsWith("script-src"));

    expect(scripts).not.toContain("unsafe-inline");
    expect(scripts).not.toContain("unsafe-eval");
  });

  it("names the two outside hosts the site talks to", () => {
    expect(policy).toContain("img-src 'self' data: https://res.cloudinary.com");
    expect(policy).toContain("connect-src 'self' https://api.web3forms.com;");
  });

  it("refuses framing, plugins and a foreign base", () => {
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).toContain("object-src 'none'");
    expect(policy).toContain("base-uri 'self'");
  });

  it("loosens only what the dev server needs", () => {
    const dev = buildContentSecurityPolicy("abc123", { dev: true });

    expect(dev).toContain("script-src 'self' 'nonce-abc123';");
    expect(dev).toContain("ws: wss:");
    expect(dev).not.toContain("upgrade-insecure-requests");
    expect(policy).toContain("upgrade-insecure-requests");
  });
});

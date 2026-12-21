import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn, getGlobalStartContext } from "@tanstack/react-start";

import { routeTree } from "./routeTree.gen";

// The nonce the request middleware in start.ts minted for this response. The
// router puts it on every script it renders. The browser has no use for it:
// what it loads from then on comes from this origin.
const getNonce = createIsomorphicFn().server(() => getGlobalStartContext()?.nonce);

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    // Start loading a page's data as soon as the visitor hovers its link.
    defaultPreload: "intent",
    ssr: { nonce: getNonce() },
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}

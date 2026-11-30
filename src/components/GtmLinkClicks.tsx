"use client";

import * as React from "react";

import { trackEvent } from "@/lib/analytics";

const CASE_PATH = /^\/works\/([^/]+)/;

/**
 * Click events for the links that matter to the studio:
 * - `email_click`: any mailto link, CMS-driven ones included
 * - `calendar_click`: the cal.com booking link
 * - `case_click`: any internal link to a case study
 *
 * One delegated listener instead of an onClick per link: these anchors are
 * spread across nav, footer, grids, case pages and Sanity content. Capture
 * phase so a handler that stops propagation can't swallow the event.
 */
export function GtmLinkClicks() {
  React.useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      // Every section carries an inspector-first id, so the nearest one names
      // where on the page the link sits (e.g. `nav-cta-meeting`).
      const link_section = link.closest("[id]")?.id ?? "";
      const href = link.getAttribute("href")!;

      if (href.startsWith("mailto:")) {
        const recipient = href.slice("mailto:".length).split("?")[0];
        trackEvent("email_click", {
          email_address: decodeURIComponent(recipient),
          link_section,
        });
        return;
      }

      const url = new URL(link.href, window.location.href);
      if (url.hostname === "cal.com") {
        trackEvent("calendar_click", { link_section });
        return;
      }

      if (url.origin !== window.location.origin) return;
      const caseSlug = url.pathname.match(CASE_PATH)?.[1];
      if (caseSlug) trackEvent("case_click", { case_slug: caseSlug, link_section });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

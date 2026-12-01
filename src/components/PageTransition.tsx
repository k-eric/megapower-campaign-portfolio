"use client";

import { useState } from "react";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const [leaving, setLeaving] = useState(false);

  const handleNavigation = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target as HTMLElement;
    const anchor = target.closest("a");

    if (!anchor) return;

    const href = anchor.getAttribute("href");

    if (
      !href ||
      href.startsWith("#") ||
      anchor.target === "_blank" ||
      anchor.hasAttribute("download")
    ) {
      return;
    }

    const destination = new URL(href, window.location.href);

    if (destination.origin !== window.location.origin) return;

    if (
      destination.pathname === window.location.pathname &&
      destination.search === window.location.search
    ) {
      return;
    }

    event.preventDefault();

    setLeaving(true);

    setTimeout(() => {
      window.location.assign(destination.href);
    }, 400);
  };

  return (
    <>
      <div className={`page-exit ${leaving ? "active" : ""}`}>
        <div className="page-exit-label">MEGAPOWER / CREATIVE</div>
      </div>

      <div onClickCapture={handleNavigation}>
        {children}
      </div>
    </>
  );
}
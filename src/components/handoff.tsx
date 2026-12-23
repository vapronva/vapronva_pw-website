"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync, preconnect } from "react-dom";

const CV_URL = "https://vapronva.ru/en";

function canAnimate() {
  return (
    CSS.supports("selector(:active-view-transition-type(handoff))") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function nameVisibleParts(isShared: (name: string) => boolean) {
  const names = new Set<string>();
  for (const part of document.querySelectorAll<HTMLElement>("[data-part]")) {
    const { part: name = "none" } = part.dataset;
    const { top, bottom } = part.getBoundingClientRect();
    const isNamed = bottom > 0 && top < innerHeight && isShared(name);
    part.style.viewTransitionName = isNamed ? name : "none";
    if (isNamed) names.add(name);
  }
  return names;
}

export default function Handoff({
  cv,
  children,
}: {
  cv: ReactNode;
  children: ReactNode;
}) {
  const [isDeparting, setIsDeparting] = useState(false);
  const isBusy = useRef(false);
  const depart = (event: MouseEvent<HTMLAnchorElement>) => {
    const { metaKey, ctrlKey, shiftKey, altKey, currentTarget: link } = event;
    if (metaKey || ctrlKey || shiftKey || altKey || !canAnimate()) return;
    event.preventDefault();
    if (isBusy.current) return;
    isBusy.current = true;
    preconnect(CV_URL);
    const { x, y, width, height } = link.getBoundingClientRect();
    const centerX = x + width / 2;
    const centerY = y + height / 2;
    const radius = Math.hypot(
      Math.max(centerX, innerWidth - centerX),
      Math.max(centerY, innerHeight - centerY),
    );
    const { style } = document.documentElement;
    style.setProperty("--reveal-center", `${centerX}px ${centerY}px`);
    style.setProperty("--reveal-radius", `${radius}px`);
    const names = nameVisibleParts(() => true);
    const cancellation = new AbortController();
    const { signal } = cancellation;
    const transition = document.startViewTransition({
      types: ["handoff"],
      update: () => {
        if (signal.aborted) return;
        flushSync(() => setIsDeparting(true));
        scrollTo(0, 0);
        nameVisibleParts((name) => names.has(name));
      },
    });
    const stay = () => {
      cancellation.abort();
      transition.skipTransition();
      isBusy.current = false;
      flushSync(() => setIsDeparting(false));
      link.focus();
    };
    const stayOnEscape = ({ key }: KeyboardEvent) => {
      if (key === "Escape") stay();
    };
    addEventListener("pageswap", stay, { signal });
    addEventListener("pagehide", stay, { signal });
    addEventListener("keydown", stayOnEscape, { signal });
    window.navigation?.addEventListener("navigateerror", stay, { signal });
    const leave = () => {
      if (signal.aborted || process.env.NODE_ENV === "development") return;
      removeEventListener("pageswap", stay);
      location.assign(CV_URL);
    };
    transition.ready.catch(() => undefined);
    void transition.finished.then(leave, leave);
  };
  return (
    <>
      <div hidden={isDeparting} className="contents">
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prefetch: [{ urls: [CV_URL], eagerness: "moderate" }],
            }),
          }}
        />
        <p className="bg-linear-to-r from-regal-blue to-cyan-900 p-2 text-center text-xn leading-tightie font-extralight text-white/90 sm:p-1.5 [&_a]:drop-shadow-glow_lg [&_a]:transition [&_a]:hover:drop-shadow-glow_lg_2">
          Pssst… My somewhat professional website is at{" "}
          <a href={CV_URL} target="_self" onClick={depart}>
            vapronva.ru
          </a>
          . Also, I self-host tons of stuff at{" "}
          <a href="https://docker.house" target="_self">
            docker.house
          </a>{" "}
          and many others with my{" "}
          <a href="https://cmld.network" target="_self">
            cmld.network
          </a>
          . And yes, I have 70+ domains.
        </p>
        {children}
      </div>
      {isDeparting ? (
        <div inert className="scheme-light-dark [view-transition-name:cv]">
          {cv}
        </div>
      ) : null}
    </>
  );
}

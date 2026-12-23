"use client";

import { useState, type ReactNode } from "react";

import IncidentBadge from "~/components/incident-badge";
import Neko from "~/components/neko";
import Starfield from "~/components/starfield";

export default function Scene({
  credits,
  children,
}: {
  credits: ReactNode;
  children: ReactNode;
}) {
  const [isStarry, setIsStarry] = useState(false);
  const [nekoSpeed, setNekoSpeed] = useState(1);
  return (
    <>
      <Neko speed={nekoSpeed} />
      <div
        id="about"
        data-look={isStarry ? "glass" : "photo"}
        className="relative flex flex-1 flex-col justify-center overflow-hidden bg-linear-to-r from-deep-slate via-deep-regal-blue to-deep-gray p-3 sm:py-6"
      >
        {isStarry ? <Starfield /> : null}
        <div className="relative z-10">
          {children}
          <footer className="mt-3 max-w-2xl sm:mx-auto sm:mt-6">
            <IncidentBadge />
            <p className="text-center text-xs font-light text-white/60 [&>*]:-my-1 [&>*]:py-1 [&>*]:drop-shadow-glow_sm [&>*]:transition [&>*]:hover:drop-shadow-glow_lg_2">
              Inspired by <a href="https://kc.is.being.pet">kc's</a> and{" "}
              <a href="https://rferee.dev">rferee's</a> personal websites.
              Thanks for being awesome!{" "}
              <button
                className="motion-reduce:hidden"
                onClick={() => setNekoSpeed(nekoSpeed + 7.5)}
              >
                Meow :)
              </button>{" "}
              <button onClick={() => setIsStarry(!isStarry)}>
                {isStarry ? "Sparks!" : "Stars!"}
              </button>
            </p>
            {credits}
          </footer>
        </div>
      </div>
    </>
  );
}

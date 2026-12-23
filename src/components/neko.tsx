"use client";

import { useEffect, useEffectEvent, useRef } from "react";

const sprites = {
  idle: ["-96px -96px"],
  alert: ["-224px -96px"],
  scratchSelf: ["-160px 0", "-192px 0", "-224px 0"],
  scratchWallN: ["0 0", "0 -32px"],
  scratchWallS: ["-224px -32px", "-192px -64px"],
  scratchWallE: ["-64px -64px", "-64px -96px"],
  scratchWallW: ["-128px 0", "-128px -32px"],
  tired: ["-96px -64px"],
  sleeping: ["-64px 0", "-64px -32px"],
  N: ["-32px -64px", "-32px -96px"],
  NE: ["0 -64px", "0 -96px"],
  E: ["-96px 0", "-96px -32px"],
  SE: ["-160px -32px", "-160px -64px"],
  S: ["-192px -96px", "-224px -64px"],
  SW: ["-160px -96px", "-192px -32px"],
  W: ["-128px -64px", "-128px -96px"],
  NW: ["-32px 0", "-32px -32px"],
};

type SpriteName = keyof typeof sprites;

export default function Neko({ speed }: { speed: number }) {
  const catRef = useRef<HTMLDivElement>(null);
  const readSpeed = useEffectEvent(() => speed);
  useEffect(() => {
    const cat = catRef.current;
    if (!cat) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const teardown = new AbortController();
    const { signal } = teardown;
    let x = 32;
    let y = 32;
    let mouseX = 0;
    let mouseY = 0;
    let frame = 0;
    let idleTime = 0;
    let idleAnimation: SpriteName | null = null;
    let idleFrame = 0;
    let timer = 0;
    const setSprite = (name: SpriteName, index: number) => {
      const frames = sprites[name];
      cat.style.backgroundPosition = frames[index % frames.length] ?? "";
    };
    const moveTo = (nextX: number, nextY: number) => {
      x = Math.min(Math.max(16, nextX), innerWidth - 16);
      y = Math.min(Math.max(16, nextY), innerHeight - 16);
      cat.style.left = `${x - 16}px`;
      cat.style.top = `${y - 16}px`;
    };
    const stopIdleAnimation = () => {
      idleAnimation = null;
      idleFrame = 0;
    };
    const pickIdleAnimation = () => {
      const choices: SpriteName[] = ["sleeping", "scratchSelf"];
      if (x < 32) choices.push("scratchWallW");
      if (y < 32) choices.push("scratchWallN");
      if (x > innerWidth - 32) choices.push("scratchWallE");
      if (y > innerHeight - 32) choices.push("scratchWallS");
      return choices[Math.floor(Math.random() * choices.length)] ?? null;
    };
    const idle = () => {
      idleTime += 1;
      if (!idleAnimation && idleTime > 10 && Math.random() < 1 / 200)
        idleAnimation = pickIdleAnimation();
      if (!idleAnimation) {
        setSprite("idle", 0);
        return;
      }
      const isSleeping = idleAnimation === "sleeping";
      if (!isSleeping) setSprite(idleAnimation, idleFrame);
      else if (idleFrame < 8) setSprite("tired", 0);
      else setSprite("sleeping", Math.floor(idleFrame / 4));
      if (idleFrame > (isSleeping ? 192 : 9)) stopIdleAnimation();
      idleFrame += 1;
    };
    const tick = () => {
      frame += 1;
      moveTo(x, y);
      const diffX = x - Math.min(mouseX, innerWidth);
      const diffY = y - Math.min(mouseY, innerHeight);
      const distance = Math.hypot(diffX, diffY);
      if (distance < 48) {
        idle();
        return;
      }
      stopIdleAnimation();
      if (idleTime > 1) {
        setSprite("alert", 0);
        idleTime = Math.min(idleTime, 7) - 1;
        return;
      }
      const northSouth =
        diffY / distance > 0.5 ? "N" : diffY / distance < -0.5 ? "S" : "";
      const westEast =
        diffX / distance > 0.5 ? "W" : diffX / distance < -0.5 ? "E" : "";
      const direction: SpriteName | "" = `${northSouth}${westEast}`;
      if (direction) setSprite(direction, frame);
      const step = Math.min(10 * readSpeed(), distance);
      moveTo(x - (diffX / distance) * step, y - (diffY / distance) * step);
    };
    const run = () => {
      clearTimeout(timer);
      if (reducedMotion.matches) return;
      timer = window.setTimeout(run, Math.max(1000 / 60, 100 / readSpeed()));
      tick();
    };
    const trackMouse = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };
    document.addEventListener("mousemove", trackMouse, { signal });
    reducedMotion.addEventListener("change", run, { signal });
    run();
    return () => {
      teardown.abort();
      clearTimeout(timer);
    };
  }, []);
  return (
    <div
      ref={catRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-[16px] left-[16px] z-2147483647 size-[32px] bg-[url(https://cdn.engineering/vapronva-pw/neko.gif)] bg-position-[-96px_-96px] [image-rendering:pixelated] motion-reduce:hidden"
    />
  );
}

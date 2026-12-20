"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

type PopupPhase = "hidden" | "open" | "closing";

const ENTER_DELAY_MS = 380;
const EXIT_DURATION_MS = 980;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function dissolveImage(
  image: HTMLImageElement,
  canvas: HTMLCanvasElement,
  duration: number,
  onDone: () => void
) {
  const rect = image.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(1, Math.round(rect.width));
  const height = Math.max(1, Math.round(rect.height));

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  canvas.style.opacity = "1";

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    onDone();
    return () => undefined;
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.drawImage(image, 0, 0, width, height);
  image.style.visibility = "hidden";

  const pixel = width < 420 ? 8 : 11;
  const cols = Math.ceil(width / pixel);
  const rows = Math.ceil(height / pixel);
  const cells: Array<[number, number, number]> = [];

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const scatter = (Math.random() - 0.5) * 10;
      cells.push([x, y, scatter]);
    }
  }

  for (let i = cells.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }

  let frameId = 0;
  let cleared = 0;
  const start = performance.now();

  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = easeInOutCubic(progress);
    const target = Math.floor(eased * cells.length);

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    while (cleared < target) {
      const [x, y, scatter] = cells[cleared];
      const size = pixel + (cleared % 3 === 0 ? 1.2 : 0.4);
      ctx.fillRect(
        x * pixel + scatter * 0.15,
        y * pixel + scatter * 0.12,
        size,
        size
      );
      cleared += 1;
    }
    ctx.restore();

    const fade = 1 - Math.max(0, progress - 0.82) / 0.18;
    canvas.style.opacity = String(fade);
    canvas.style.transform = `translate3d(0, ${progress * 8}px, 0) scale(${1 - progress * 0.04})`;

    if (progress < 1) {
      frameId = window.requestAnimationFrame(tick);
    } else {
      onDone();
    }
  };

  frameId = window.requestAnimationFrame(tick);
  return () => window.cancelAnimationFrame(frameId);
}

export default function ContactPopup() {
  const [phase, setPhase] = useState<PopupPhase>("hidden");
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stopDissolveRef = useRef<(() => void) | null>(null);

  const finishClose = useCallback(() => {
    stopDissolveRef.current?.();
    stopDissolveRef.current = null;
    setPhase("hidden");
  }, []);

  const handleClose = useCallback(() => {
    if (phase !== "open") return;
    setPhase("closing");
  }, [phase]);

  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      setPhase("open");
    }, ENTER_DELAY_MS);

    return () => window.clearTimeout(openTimer);
  }, []);

  useEffect(() => {
    if (phase === "hidden") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase, handleClose]);

  useEffect(() => {
    if (phase !== "closing") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      const timer = window.setTimeout(finishClose, 180);
      return () => window.clearTimeout(timer);
    }

    const image = imageWrapRef.current?.querySelector("img");
    const canvas = canvasRef.current;
    if (!image || !canvas) {
      const timer = window.setTimeout(finishClose, EXIT_DURATION_MS);
      return () => window.clearTimeout(timer);
    }

    const startDissolve = () => {
      stopDissolveRef.current = dissolveImage(image, canvas, EXIT_DURATION_MS, finishClose);
    };

    if (!image.complete || image.naturalWidth === 0) {
      image.decode().then(startDissolve).catch(finishClose);
    } else {
      startDissolve();
    }

    return () => {
      stopDissolveRef.current?.();
      stopDissolveRef.current = null;
    };
  }, [phase, finishClose]);

  if (phase === "hidden") return null;

  const isClosing = phase === "closing";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-3 pb-[max(5.5rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Piles health tip"
    >
      <button
        type="button"
        aria-label="Close health tip popup"
        onClick={handleClose}
        className={`absolute inset-0 bg-[#072A63]/70 backdrop-blur-sm ${
          isClosing ? "animate-backdrop-out" : "animate-backdrop-in"
        }`}
      />

      <div
        className={`relative z-10 flex w-full max-w-[min(94vw,860px)] items-center justify-center will-change-transform ${
          isClosing ? "popup-image-out" : "popup-image-in"
        }`}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close health tip"
          className={`absolute -right-1 -top-1 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B3D8C] shadow-md transition-opacity duration-300 hover:bg-[#E8F7EE] sm:right-2 sm:top-2 sm:h-10 sm:w-10 ${
            isClosing ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <X className="h-5 w-5" />
        </button>

        <div ref={imageWrapRef} className="relative w-full">
          <Image
            src="/images/health-tip-popup-v3.jpg"
            alt="Health guide: Piles se bachav ke liye 4 aasaan upay — fibre, paani, exercise aur toilet habits"
            width={1600}
            height={900}
            priority
            sizes="(max-width: 640px) 94vw, (max-width: 1024px) 86vw, 860px"
            className="h-auto max-h-[min(72dvh,900px)] w-full rounded-xl object-contain shadow-2xl sm:max-h-[min(82dvh,900px)] sm:rounded-2xl"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full rounded-xl sm:rounded-2xl ${
              isClosing ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

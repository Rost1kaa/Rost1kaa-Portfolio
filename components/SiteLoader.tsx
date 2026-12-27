"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";

/** True once the loader has played in this page session (survives route changes). */
let hasPlayed = false;

type Phase = "loading" | "leaving" | "done";

const MIN_VISIBLE_MS = 950;
const MAX_WAIT_MS = 2600;
const LEAVE_MS = 480;

/**
 * Initial loading screen. Shows the "# with purpose." tagline with a small dot
 * that travels back and forth along a soft path. It plays once per full page
 * load and is skipped on client-side navigation.
 */
export function SiteLoader({ tagline }: { tagline: string }) {
  const [phase, setPhase] = useState<Phase>(() =>
    hasPlayed ? "done" : "loading",
  );

  useEffect(() => {
    if (hasPlayed) {
      setPhase("done");
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minVisible = reduce ? 0 : MIN_VISIBLE_MS;
    const leaveMs = reduce ? 150 : LEAVE_MS;
    const startedAt = performance.now();

    let finished = false;
    let capTimer = 0;
    let leaveTimer = 0;
    let doneTimer = 0;

    document.documentElement.classList.add("is-loading");

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(capTimer);
      window.removeEventListener("load", finish);

      // Let the dot finish a short travel before the overlay leaves.
      const wait = Math.max(0, minVisible - (performance.now() - startedAt));
      leaveTimer = window.setTimeout(() => {
        setPhase("leaving");
        doneTimer = window.setTimeout(() => {
          hasPlayed = true;
          document.documentElement.classList.remove("is-loading");
          setPhase("done");
        }, leaveMs);
      }, wait);
    };

    window.addEventListener("load", finish, { once: true });
    capTimer = window.setTimeout(finish, MAX_WAIT_MS);
    if (document.readyState === "complete") finish();

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(capTimer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      document.documentElement.classList.remove("is-loading");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{ opacity: phase === "leaving" ? 0 : 1 }}
      transition={{ duration: LEAVE_MS / 1000, ease: EASE }}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ink ${
        phase === "leaving" ? "pointer-events-none" : ""
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-paper">
          <span className="text-muted">#</span> {tagline}
        </p>
        <span aria-hidden="true" className="relative block h-4 w-44">
          <span className="loader-dot absolute left-0 top-1/2 -mt-[2.5px] block size-[5px] rounded-full bg-paper" />
        </span>
      </div>
    </motion.div>
  );
}

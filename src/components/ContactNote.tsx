"use client";

import { motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { Rough } from "./Rough";

type Status = "ready" | "sending" | "done" | "error";

const EMAIL = "jantaihongching0119@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/jan-tai/";

/** A small envelope in the corner that opens Jan's contact details and signup. */
export function ContactNote() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("ready");
  const [problem, setProblem] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), nickname: form.get("nickname") }),
      });
      if (response.ok) return setStatus("done");
      const body = await response.json().catch(() => null);
      setProblem(body?.error ?? "That didn't save. Please try again.");
    } catch {
      setProblem("You seem to be offline. Please try again.");
    }
    setStatus("error");
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="absolute bottom-3 right-3 z-20 w-[84px] cursor-pointer rounded-xl font-hand text-[1.05rem] leading-[0.95] md:bottom-6 md:right-6 md:w-[96px] md:text-xl md:leading-none"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        whileHover={{ rotate: -4, scale: 1.06, transition: { duration: 0.2 } }}
      >
        <svg viewBox="0 0 100 70" className="mx-auto block w-[82%] overflow-visible" aria-hidden="true">
          <Rough seed={501} d="M5 8 L95 5 L96 64 L4 66Z" fill="#fffdf8" />
          <Rough seed={502} d="M6 9 L50 42 L94 6" />
        </svg>
        <span className="mt-1.5 block">contact me</span>
      </motion.button>

      <dialog
        ref={dialog}
        aria-labelledby="contact-title"
        className="paper-note m-auto w-[min(92vw,440px)] overflow-visible bg-transparent text-ink"
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <svg
          viewBox="0 0 440 560"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <Rough seed={511} d="M8 10 L432 5 L435 552 L5 556Z" fill="#fffdf8" roughness={1.6} />
        </svg>
        <div className="relative max-h-[86dvh] overflow-y-auto overscroll-contain px-7 py-8 sm:px-10">
          <h2 id="contact-title" className="pr-10 font-hand text-4xl leading-none">
            Contact me
          </h2>
          <ul className="mt-5 space-y-3">
            <li>
              <span className="block font-hand text-xl leading-none">Email</span>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-1 inline-block py-1 text-[clamp(0.85rem,4.2vw,1rem)] underline decoration-1 underline-offset-4"
              >
                {EMAIL}
              </a>
            </li>
            <li>
              <span className="block font-hand text-xl leading-none">LinkedIn</span>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block py-1 underline decoration-1 underline-offset-4"
              >
                linkedin.com/in/jan-tai<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <svg viewBox="0 0 360 8" className="mt-6 block w-full overflow-visible" aria-hidden="true">
            <Rough seed={531} d="M0 4 C90 0 260 8 360 3" strokeWidth={2} />
          </svg>
          <h3 className="mt-6 text-balance font-hand text-[1.7rem] leading-none">Hiring for GTM or ops?</h3>
          {status === "done" ? (
            <p role="status" className="mt-4 text-lg leading-relaxed">
              Got it. I&apos;ll write to you soon.
            </p>
          ) : (
            <form onSubmit={submit}>
              <p className="mt-3 leading-relaxed">Leave your email, let&apos;s chat!</p>
              <label htmlFor="contact-email" className="mt-5 block font-hand text-xl leading-none">
                Your email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                aria-describedby="contact-problem"
                className="mt-2 w-full border-b-[3px] border-ink bg-transparent px-1 py-2 text-lg"
              />
              {/* People never see this field. Bots fill it in. */}
              <input name="nickname" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <p id="contact-problem" role="alert" className="mt-2 text-[#9b2c14] empty:hidden">
                {status === "error" ? problem : ""}
              </p>
              <button
                type="submit"
                className="relative mt-6 cursor-pointer px-7 py-3.5 font-hand text-2xl leading-none text-[#fffaf0] transition-transform duration-200 hover:-rotate-2 hover:scale-105"
              >
                <svg
                  viewBox="0 0 220 60"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <Rough
                    seed={221}
                    d="M12 6 C70 2 150 3 208 6 C218 20 218 42 208 54 C150 58 70 58 12 55 C2 42 2 18 12 6Z"
                    fill="#80512f"
                    strokeWidth={3}
                  />
                </svg>
                <span className="relative">{status === "sending" ? "Sending..." : "Let's chat"}</span>
              </button>
            </form>
          )}
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="absolute right-3 top-4 h-11 w-11 cursor-pointer p-3 transition-transform duration-200 hover:rotate-12"
          >
            <svg viewBox="0 0 24 24" className="overflow-visible" aria-hidden="true">
              <Rough seed={521} d="M3 3 L21 21 M21 3 L3 21" strokeWidth={3.5} />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  );
}

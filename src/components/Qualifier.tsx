"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowLeft, Check, MessageCircle, Spade } from "lucide-react";
import { useCallback, useId, useRef, useState } from "react";
import { track, whenFlushed } from "@/lib/analytics";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type View =
  | "question"
  | "eligibility"
  | "ineligible"
  | "rejected"
  | "unavailable";

const btnBase =
  "inline-flex min-h-14 w-full touch-manipulation items-center justify-center gap-2.5 rounded-xl px-6 text-[0.95rem] font-bold tracking-[0.12em] transition duration-200 active:scale-[0.98]";

const btnPrimary = `${btnBase} bg-jade text-ink shadow-[0_0_0_1px_rgba(212,175,55,0.5),0_10px_30px_-10px_rgba(0,200,150,0.65)] hover:bg-[#12dba9] hover:shadow-[0_0_0_1px_rgba(212,175,55,0.9),0_14px_40px_-8px_rgba(0,200,150,0.85)]`;

const btnGhost = `${btnBase} border border-white/20 text-paper/85 hover:border-gold/70 hover:bg-white/[0.03] hover:text-paper`;

const btnQuiet =
  "inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm text-mist transition-colors hover:text-paper";

const headingClass =
  "text-balance text-center font-display text-[1.65rem] leading-tight outline-none sm:text-3xl";

export function Qualifier() {
  const [view, setView] = useState<View>("question");
  const [confirmed, setConfirmed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const interacted = useRef(false);
  const redirecting = useRef(false);
  const checkId = useId();
  const hintId = useId();

  // Moves focus to the new heading after a visitor action, so keyboard and
  // screen-reader users land on the new content. Stable identity on purpose:
  // an inline ref callback would re-run (and steal focus) on every render.
  const focusHeading = useCallback((el: HTMLHeadingElement | null) => {
    if (el && interacted.current) el.focus({ preventScroll: true });
  }, []);

  const go = (next: View) => {
    interacted.current = true;
    setView(next);
  };

  const backToQuestion = () => {
    setConfirmed(false);
    setShowHint(false);
    go("question");
  };

  const onYes = () => {
    track("yes_selected");
    go("eligibility");
  };

  const onNo = () => {
    track("no_selected");
    go("rejected");
  };

  const onConfirm = async () => {
    if (!confirmed) {
      setShowHint(true);
      return;
    }
    if (redirecting.current) return;

    const url = getWhatsAppUrl();
    if (!url) {
      go("unavailable");
      return;
    }

    redirecting.current = true;
    track("eligibility_confirmed");
    track("whatsapp_redirect_clicked");
    await whenFlushed();
    window.location.replace(url);
  };

  return (
    <section
      aria-labelledby="qualifier-title"
      className="relative mt-7 w-full max-w-md rounded-2xl border border-gold/35 bg-[#0c1412]/85 p-6 shadow-[0_0_70px_-20px_rgba(0,200,150,0.4)] before:pointer-events-none before:absolute before:inset-1.5 before:rounded-[14px] before:border before:border-gold/15 sm:bg-[#0c1412]/70 sm:p-8 sm:backdrop-blur-md"
    >
      <div
        className="mb-5 flex items-center gap-3 text-gold/70"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold/50" />
        <Spade className="size-4" fill="currentColor" strokeWidth={1.5} />
        <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold/50" />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={view}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {view === "question" && (
            <>
              <h2
                id="qualifier-title"
                ref={focusHeading}
                tabIndex={-1}
                className={headingClass}
              >
                Do you know how to play Poker?
              </h2>
              <div className="mt-7 flex flex-col gap-3">
                <button type="button" onClick={onYes} className={btnPrimary}>
                  <Spade className="size-5" fill="currentColor" strokeWidth={1.5} />
                  Yes, I know how to play Poker
                </button>
                <button type="button" onClick={onNo} className={btnGhost}>
                  No, I&apos;m new to Poker
                </button>
              </div>
            </>
          )}

          {view === "eligibility" && (
            <>
              <h2
                id="qualifier-title"
                ref={focusHeading}
                tabIndex={-1}
                className={headingClass}
              >
                One last check
              </h2>
              <p className="mt-3 text-center text-sm text-mist">
                RPCDEN is a free recreational community for adults who are
                legally allowed to take part where they live (including under
                applicable state laws in India). Knowing Poker does not by
                itself mean you are eligible.
              </p>

              <label
                htmlFor={checkId}
                className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <input
                  id={checkId}
                  type="checkbox"
                  className="peer sr-only"
                  checked={confirmed}
                  onChange={(e) => {
                    setConfirmed(e.target.checked);
                    if (e.target.checked) setShowHint(false);
                  }}
                  aria-describedby={showHint ? hintId : undefined}
                />
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-gold/60 text-ink transition peer-checked:border-jade peer-checked:bg-jade peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
                >
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <span className="text-sm leading-relaxed text-paper/90">
                  I confirm that I am 18 or older and legally allowed to take
                  part under the laws where I live, including any rules that
                  apply to poker or online games in my state or territory.
                </span>
              </label>

              <p className="mt-4 text-center text-xs leading-relaxed text-mist">
                The next step opens WhatsApp in your browser or app so you can
                message our community team. You will leave this website when
                you tap the button below.
              </p>

              {showHint && (
                <p
                  id={hintId}
                  role="alert"
                  className="mt-3 text-center text-sm text-gold"
                >
                  Tick the box to confirm and continue.
                </p>
              )}

              <button
                type="button"
                onClick={onConfirm}
                aria-disabled={!confirmed}
                className={`${btnPrimary} mt-5 ${confirmed ? "" : "opacity-60"}`}
              >
                <MessageCircle className="size-5" strokeWidth={2} />
                Open WhatsApp to continue
              </button>

              <div className="mt-3 flex items-center justify-between">
                <button type="button" onClick={backToQuestion} className={btnQuiet}>
                  <ArrowLeft className="size-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => go("ineligible")}
                  className={btnQuiet}
                >
                  I&apos;m not eligible
                </button>
              </div>
            </>
          )}

          {view === "ineligible" && (
            <>
              <h2
                id="qualifier-title"
                ref={focusHeading}
                tabIndex={-1}
                className={headingClass}
              >
                Sorry, we can&apos;t continue.
              </h2>
              <p className="mt-3 text-center text-sm text-mist">
                RPCDEN is only for adults who are legally allowed to take part
                where they live.
              </p>
              <div className="mt-6 flex justify-center">
                <button type="button" onClick={backToQuestion} className={btnQuiet}>
                  <ArrowLeft className="size-4" />
                  Back
                </button>
              </div>
            </>
          )}

          {view === "rejected" && (
            <>
              <h2
                id="qualifier-title"
                ref={focusHeading}
                tabIndex={-1}
                className={headingClass}
              >
                Sorry! This experience is designed for people who already know
                how to play Poker.
              </h2>
              <div className="mt-6 flex justify-center">
                <button type="button" onClick={backToQuestion} className={btnQuiet}>
                  <ArrowLeft className="size-4" />
                  Back
                </button>
              </div>
            </>
          )}

          {view === "unavailable" && (
            <>
              <h2
                id="qualifier-title"
                ref={focusHeading}
                tabIndex={-1}
                className={headingClass}
              >
                WhatsApp isn&apos;t available right now
              </h2>
              <p className="mt-3 text-center text-sm text-mist" role="alert">
                We couldn&apos;t open the chat. Please try again in a little
                while.
              </p>
              <div className="mt-6 flex justify-center">
                <button type="button" onClick={backToQuestion} className={btnQuiet}>
                  <ArrowLeft className="size-4" />
                  Back
                </button>
              </div>
            </>
          )}
        </m.div>
      </AnimatePresence>
    </section>
  );
}

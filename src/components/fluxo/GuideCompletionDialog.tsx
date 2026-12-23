import { useEffect, useRef, useState, type CSSProperties } from "react";
/* guia-concluido.png without its empty margin, 600px wide (2.5x the size on screen). */
import illustration from "../../assets/tutorial/guia-concluido.webp";

const REDIRECT_SECONDS = 8;

const CONFETTI_COLORS = ["var(--ciano)", "var(--laranja)", "var(--verde)", "var(--roxo)"];
/* Fixed spread (no randomness): column, sideways drift, turn and start of each piece. */
const confetti = Array.from({ length: 25 }, (_, index) => ({
  left: `${2 + index * 4}%`,
  color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
  "--drift": `${(index * 29) % 49 - 24}px`,
  "--turn": `${(index % 2 ? 1 : -1) * (180 + (index * 67) % 270)}deg`,
  "--delay": `${200 + (index * 173) % 400}ms`,
}) as CSSProperties);

/* Called on the last step, so the picture is ready when the dialog opens. */
export function preloadGuideCompletion() {
  new Image().src = illustration;
}

type GuideCompletionDialogProps = {
  /* Texts of the flow (navegacaoEtapasContent.completion). */
  content: {
    title: string;
    text: string;
    countdownTemplate: string;
    redirectNotice: string;
    leaveLabel: string;
    stayLabel: string;
  };
  /* "Continuar nesta página", Esc or a click outside: stay on the page. */
  onStay: () => void;
  /* Button, or the end of the countdown. */
  onLeave: () => void;
};

/* Congratulations at the end of the tutorial, in both flows, with an automatic return to the page of the flow. Mounted only while open:
   unmounting stops the countdown. The countdown pauses while the mouse is over the card or the buttons are
   being used with the keyboard. Styles in tutorial.css. */
export function GuideCompletionDialog({ content, onStay, onLeave }: GuideCompletionDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const leave = useRef(onLeave);
  leave.current = onLeave;
  const remaining = useRef(REDIRECT_SECONDS * 1000);
  const [seconds, setSeconds] = useState<number>(REDIRECT_SECONDS);
  const [hovered, setHovered] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const paused = hovered || keyboard;

  useEffect(() => {
    const element = dialog.current!;
    /* Safari does not focus a clicked button: fall back to the finish button of the card. */
    const active = document.activeElement;
    const trigger = active instanceof HTMLElement && active !== document.body
      ? active : document.querySelector<HTMLElement>(".tutorial-panel .button-link--forward");
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    heading.current?.focus({ preventScroll: true });

    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, []);

  /* Based on the clock, so a throttled background tab does not stretch the countdown. */
  useEffect(() => {
    if (paused) return;
    const deadline = Date.now() + remaining.current;
    const timer = setInterval(() => {
      const left = Math.max(0, deadline - Date.now());
      setSeconds(Math.ceil(left / 1000));
      if (left > 0) return;
      clearInterval(timer);
      leave.current();
    }, 100);
    return () => {
      clearInterval(timer);
      remaining.current = Math.max(0, deadline - Date.now());
    };
  }, [paused]);

  return <dialog ref={dialog} className="guide-completion" role="dialog" aria-modal="true"
    aria-labelledby="guide-completion-title" aria-describedby="guide-completion-text guide-completion-notice"
    onClose={event => { if (!event.currentTarget.open) onStay(); }}
    onClick={event => { if (event.target === event.currentTarget) onStay(); }}
    onKeyDown={event => {
      if (event.key !== "Tab") return;
      const buttons = event.currentTarget.querySelectorAll("button");
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === heading.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }}>
    <div className={paused ? "guide-completion__card is-paused" : "guide-completion__card"}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}>
      {/* Behind the content of the card (z-index), once, and not at all with reduced motion. */}
      <div className="guide-completion__confetti" aria-hidden="true">{confetti.map((style, index) => <i key={index} style={style} />)}</div>
      <img className="guide-completion__image" src={illustration} width={600} height={559} alt="" />
      <h2 id="guide-completion-title" className="guide-completion__title" ref={heading} tabIndex={-1}>{content.title}</h2>
      <p id="guide-completion-text" className="guide-completion__text">{content.text}</p>
      {/* The visible countdown is hidden from screen readers; they get one fixed notice, read when the dialog opens. */}
      <p id="guide-completion-notice" className="tutorial-sr-only">{content.redirectNotice.replace("{seconds}", String(REDIRECT_SECONDS))}</p>
      <div className="guide-completion__countdown" aria-hidden="true">
        <div className="guide-completion__track"><span style={{ "--left": seconds / REDIRECT_SECONDS, animationDuration: `${REDIRECT_SECONDS}s` } as CSSProperties} /></div>
        <p>{content.countdownTemplate.replace("{seconds}", String(seconds)).replace("{unit}", seconds === 1 ? "segundo" : "segundos")}</p>
      </div>
      {/* Keyboard focus on a button pauses; leaving the browser window keeps the button focused, and the pause. */}
      <div className="guide-completion__actions"
        onFocus={event => setKeyboard(event.target.matches(":focus-visible"))}
        onBlur={event => { if (document.activeElement !== event.target) setKeyboard(false); }}>
        <button type="button" className="button-link button-link--forward" onClick={onLeave}>{content.leaveLabel}</button>
        <button type="button" className="button-link button-link--outline-navy guide-completion__stay" onClick={onStay}>{content.stayLabel}</button>
      </div>
    </div>
  </dialog>;
}

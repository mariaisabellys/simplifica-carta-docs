import { useEffect, useRef, useState } from "react";
import { copyEmailOnce, isEmailCopyPending, subscribeEmailCopy } from "../../features/atendimento/email-copy-coordinator";
import "../../styles/email-support.css";

type Props = {
  contactId?: string;
  address: string;
  enabled: boolean;
  label: string;
  successMessage: string;
  failureMessage: string;
};

export function EmailCopyControl({ contactId = "gesed", address, enabled, label, successMessage, failureMessage }: Props) {
  const [pending, setPending] = useState(() => isEmailCopyPending(contactId));
  const [feedback, setFeedback] = useState("");
  const [slow, setSlow] = useState(false);
  const initiatedHere = useRef(false);
  const revision = useRef(0);

  useEffect(() => {
    revision.current += 1;
    initiatedHere.current = false;
    setFeedback("");
    setSlow(false);
    setPending(isEmailCopyPending(contactId));
    return subscribeEmailCopy(() => setPending(isEmailCopyPending(contactId)));
  }, [contactId, address, enabled]);

  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => setSlow(true), 10_000);
    return () => window.clearTimeout(timer);
  }, [pending, address]);

  useEffect(() => {
    if (!feedback || feedback === failureMessage) return;
    const timer = window.setTimeout(() => setFeedback(""), 5_000);
    return () => window.clearTimeout(timer);
  }, [feedback, failureMessage]);

  async function copy() {
    if (!enabled || pending) return;
    const currentRevision = revision.current;
    initiatedHere.current = true;
    setFeedback("");
    setSlow(false);
    setPending(true);
    const result = await copyEmailOnce(contactId, address);
    if (currentRevision !== revision.current) return;
    setPending(false);
    if (!result) return;
    initiatedHere.current = false;
    setFeedback(result.status === "success" ? successMessage : failureMessage);
  }

  return (
    <div className="email-copy-control">
      {enabled ? <button type="button" className="email-copy-control__button" onClick={copy} disabled={pending}>
        {pending ? "Copiando…" : label}
      </button> : null}
      <p className="email-copy-control__status" role="status" aria-live="polite">
        {feedback || (pending && slow ? "A cópia pode demorar. Você também pode selecionar o endereço e copiá-lo manualmente." : pending && initiatedHere.current ? "Copiando o endereço…" : "")}
      </p>
    </div>
  );
}

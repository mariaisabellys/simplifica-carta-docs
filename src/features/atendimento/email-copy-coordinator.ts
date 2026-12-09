import { copiarTexto, type CopyResult } from "../../lib/clipboard";

const pendingContacts = new Set<string>();
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

export function subscribeEmailCopy(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function isEmailCopyPending(contactId: string) {
  return pendingContacts.has(contactId);
}

export async function copyEmailOnce(contactId: string, address: string): Promise<CopyResult | null> {
  if (pendingContacts.has(contactId)) return null;
  pendingContacts.add(contactId);
  notify();
  try {
    return await copiarTexto(address);
  } catch {
    return { status: "failed", reason: "write-failed" };
  } finally {
    pendingContacts.delete(contactId);
    notify();
  }
}

export type ParagraphMeasurement = { paragraphLines: number[]; layoutRevision: number };

/** Mede blocos textuais em um espelho sem padding/min-height e fora da árvore acessível. */
export function medirParagrafosDoControle(control: HTMLInputElement | HTMLTextAreaElement, layoutRevision = 0): ParagraphMeasurement | null {
  const rect = control.getBoundingClientRect();
  if (!control.isConnected || rect.width <= 0 || control.hidden) return null;
  if (document.fonts?.status === "loading") return null;
  const style = getComputedStyle(control);
  const lineHeight = Number.parseFloat(style.lineHeight);
  const horizontalPadding = Number.parseFloat(style.paddingLeft) + Number.parseFloat(style.paddingRight);
  const horizontalBorder = Number.parseFloat(style.borderLeftWidth) + Number.parseFloat(style.borderRightWidth);
  const width = rect.width - horizontalPadding - horizontalBorder;
  if (!Number.isFinite(lineHeight) || lineHeight <= 0 || width <= 0) return null;
  const paragraphs = control.value.replaceAll("\r\n", "\n").split(/\n+/u).filter((paragraph) => paragraph.trim());
  if (!paragraphs.length) return { paragraphLines: [], layoutRevision };
  const mirror = document.createElement("div");
  mirror.setAttribute("aria-hidden", "true");
  Object.assign(mirror.style, {
    position: "fixed", visibility: "hidden", pointerEvents: "none", inset: "0 auto auto -10000px",
    width: `${width}px`, height: "auto", minHeight: "0", padding: "0", border: "0", margin: "0",
    fontFamily: style.fontFamily, fontSize: style.fontSize, fontStyle: style.fontStyle,
    fontWeight: style.fontWeight, fontStretch: style.fontStretch, lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing, wordSpacing: style.wordSpacing, textTransform: style.textTransform,
    whiteSpace: "pre-wrap", overflowWrap: style.overflowWrap || "break-word", wordBreak: style.wordBreak,
  });
  document.body.append(mirror);
  try {
    const paragraphLines = paragraphs.map((paragraph) => {
      mirror.textContent = paragraph;
      const ratio = mirror.getBoundingClientRect().height / lineHeight;
      const rounded = Math.round(ratio);
      return Number.isFinite(ratio) && Math.abs(ratio - rounded) <= 0.1 ? Math.max(1, rounded) : Number.NaN;
    });
    return paragraphLines.some(Number.isNaN) ? null : { paragraphLines, layoutRevision };
  } finally {
    mirror.remove();
  }
}

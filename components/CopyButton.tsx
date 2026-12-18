"use client";

import { useEffect, useState, type CSSProperties } from "react";

export const CITATION =
  "Messaad, A. (2026). Ahmed Messaad, PhD candidate in electronics [Personal academic website]. https://messaad.cc.cd";

const IDLE = "Copy citation";

export default function CopyButton({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  const [label, setLabel] = useState(IDLE);

  // Show the result briefly, then return to the design's label.
  useEffect(() => {
    if (label === IDLE) return;
    const timer = setTimeout(() => setLabel(IDLE), 1600);
    return () => clearTimeout(timer);
  }, [label]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(CITATION);
      setLabel("Citation copied");
    } catch {
      setLabel("Copy failed");
    }
  }

  return (
    <button type="button" className={className} style={style} onClick={copy}>
      {label}
    </button>
  );
}

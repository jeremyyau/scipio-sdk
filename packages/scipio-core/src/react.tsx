import React from "react";
import { obfuscateText, ObfuscatedNode } from "./core";

export interface ScipioTextProps {
  secretKey: string;
  content: string;
  mode?: "char" | "word" | "sentence";
  decoyDensity?: number;
  locale?: string | string[];
  className?: string;
}

export function ScipioText({
  secretKey,
  content,
  mode = "word",
  decoyDensity = 0.1,
  locale,
  className,
}: ScipioTextProps) {
  const { nodes } = obfuscateText(content, {
    secretKey,
    mode,
    decoyDensity,
    locale,
  });

  return (
    <span
      className={`scipio-stage ${className || ""}`.trim()}
      style={{ display: "inline-flex", flexWrap: "wrap" }}
    >
      {nodes.map((node: ObfuscatedNode, i: number) =>
        node.isDecoy ? (
          <span
            key={`decoy-${i}`}
            aria-hidden="true"
            tabIndex={-1}
            style={{
              position: "absolute",
              width: 0,
              height: 0,
              opacity: 0,
              pointerEvents: "none",
            }}
          >
            {node.text}
          </span>
        ) : (
          <span
            key={`node-${i}`}
            style={{ order: node.order, whiteSpace: "pre-wrap" }}
          >
            {node.text}
          </span>
        ),
      )}
    </span>
  );
}

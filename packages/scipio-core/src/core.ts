import { generateLyokoToken } from "./crypto";
import { generateNumericSeed, createPRNG } from "./prng";
import { seededShuffle } from "./shuffle";
import { generateDecoys } from "./decoy";

export interface ObfuscateOptions {
  secretKey: string;
  mode?: "char" | "word" | "sentence";
  decoyDensity?: number;
  locale?: string | string[];
}

export interface ObfuscatedNode {
  text: string;
  order: number;
  isDecoy: boolean;
}

export interface ObfuscateResult {
  nodes: ObfuscatedNode[];
  rawScrambledText: string;
}

/**
 * Pure algorithmic pipeline for SCIPIO obfuscation.
 * Can be used in non-React environments, API endpoints, or for testing and debugging.
 */
export function obfuscateText(
  content: string,
  options: ObfuscateOptions,
): ObfuscateResult {
  const {
    secretKey,
    mode = "word",
    decoyDensity = 0.1,
    locale,
  } = options;

  // 1. Generate Temporal LyokoToken
  const token = generateLyokoToken(secretKey);

  // 2. Tokenize content using native Intl.Segmenter
  const granularity =
    mode === "char" ? "grapheme" : mode === "sentence" ? "sentence" : "word";
  const segmenter = new Intl.Segmenter(locale || undefined, { granularity });

  const textNodes = Array.from(segmenter.segment(content)).map(
    (s) => s.segment,
  );

  const nodes = textNodes.map((text, index) => ({
    text,
    originalIndex: index,
    isDecoy: false,
  }));

  // 3. Initialize PRNG and prepare decoys
  const seed = generateNumericSeed(token);
  const prng = createPRNG(seed);

  const decoyCount = Math.ceil(textNodes.length * decoyDensity);
  const decoyStrings = generateDecoys(textNodes, prng, decoyCount);

  const decoyNodes = decoyStrings.map((text, ind) => ({
    text,
    isDecoy: true,
    originalIndex: textNodes.length + ind,
  }));

  // Combine real and fake nodes, then shuffle
  const combinedNodes = [
    ...nodes,
    ...decoyNodes.map((d) => ({
      text: d.text,
      originalIndex: d.originalIndex,
      isDecoy: d.isDecoy,
    })),
  ];
  const shuffledNodes = seededShuffle(combinedNodes, prng);

  const outputNodes: ObfuscatedNode[] = shuffledNodes.map((node) => ({
    text: node.text,
    order: node.originalIndex,
    isDecoy: node.isDecoy,
  }));

  const rawScrambledText = outputNodes.map((n) => n.text).join("");

  return {
    nodes: outputNodes,
    rawScrambledText,
  };
}

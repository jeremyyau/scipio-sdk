import { describe, it, expect } from 'vitest';
import { obfuscateText } from '../src/core';

describe('src/core.ts - obfuscateText pipeline', () => {
  const secretKey = 'test-secret-key-12345';
  const text = 'Sovereign zero-hydration client-side defense protocol.';

  it('應輸出打亂的節點陣列與 rawScrambledText', () => {
    const res = obfuscateText(text, { secretKey, mode: 'word', decoyDensity: 0.2 });
    expect(res.nodes.length).toBeGreaterThan(0);
    expect(res.rawScrambledText).toBeTypeOf('string');
    expect(res.rawScrambledText.length).toBeGreaterThan(0);
  });

  it('按照 order 重新排序非誘餌節點後應 100% 還原原始文字', () => {
    const res = obfuscateText(text, { secretKey, mode: 'word', decoyDensity: 0.3 });
    const realNodes = res.nodes.filter((n) => !n.isDecoy);
    const sorted = [...realNodes].sort((a, b) => a.order - b.order);
    const reconstructed = sorted.map((n) => n.text).join('');

    expect(reconstructed).toBe(text);
  });

  it('打亂後的 rawScrambledText 順序應與原文字不同（抗靜態爬蟲）', () => {
    const res = obfuscateText(text, { secretKey, mode: 'word', decoyDensity: 0.3 });
    // 因為有 Fisher-Yates shuffle 與蜜罐注入，直接 join 的結果必須不同於原文字
    expect(res.rawScrambledText).not.toBe(text);
  });
});

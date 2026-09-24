import { describe, it, expect } from 'vitest';
import { generateDecoys } from '../src/decoy';
import { createPRNG } from '../src/prng';

describe('src/decoy.ts - Context-Aware Decoy Generation', () => {
  const sourceNodes = ['The', 'quick', 'brown', 'fox', 'jumps', 'over', 'lazy', 'dog'];

  it('生成的誘餌數量應與要求的 count 完全相符', () => {
    const prng = createPRNG(42);
    const decoys = generateDecoys(sourceNodes, prng, 5);

    expect(decoys).toHaveLength(5);
    decoys.forEach((decoy) => {
      expect(decoy).toBeTypeOf('string');
      expect(decoy.length).toBeGreaterThan(0);
    });
  });

  it('所有誘餌片段必須來自原始文字節點的組合', () => {
    const prng = createPRNG(100);
    const decoys = generateDecoys(sourceNodes, prng, 10);

    decoys.forEach((phrase) => {
      const words = phrase.split(' ');
      words.forEach((word) => {
        expect(sourceNodes).toContain(word);
      });
    });
  });

  it('邊界條件：當 count <= 0 或 sourceNodes 為空時應回傳空陣列', () => {
    const prng = createPRNG(1);
    expect(generateDecoys(sourceNodes, prng, 0)).toEqual([]);
    expect(generateDecoys(sourceNodes, prng, -5)).toEqual([]);
    expect(generateDecoys([], prng, 5)).toEqual([]);
  });

  it('相同 PRNG 序列應生成 100% 相同的誘餌字串（確定性）', () => {
    const decoys1 = generateDecoys(sourceNodes, createPRNG(777), 4);
    const decoys2 = generateDecoys(sourceNodes, createPRNG(777), 4);

    expect(decoys1).toEqual(decoys2);
  });
});

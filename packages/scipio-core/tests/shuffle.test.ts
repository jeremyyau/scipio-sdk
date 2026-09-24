import { describe, it, expect } from 'vitest';
import { seededShuffle } from '../src/shuffle';
import { createPRNG } from '../src/prng';

describe('src/shuffle.ts - seededShuffle (Fisher-Yates)', () => {
  it('重排後陣列元素必須守恆（不增加、不減少、不重複）', () => {
    const original = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    const prng = createPRNG(42);
    const shuffled = seededShuffle(original, prng);

    expect(shuffled).toHaveLength(original.length);
    expect([...shuffled].sort()).toEqual([...original].sort());
  });

  it('相同 PRNG 序列必須產生 100% 相同之置換結果（確定性）', () => {
    const list = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const shuffled1 = seededShuffle(list, createPRNG(999));
    const shuffled2 = seededShuffle(list, createPRNG(999));

    expect(shuffled1).toEqual(shuffled2);
  });

  it('重排不應改變原陣列（不可變性 Immutability）', () => {
    const original = ['X', 'Y', 'Z'];
    const copy = [...original];
    const prng = createPRNG(123);
    seededShuffle(original, prng);

    expect(original).toEqual(copy);
  });

  it('邊界條件：空陣列與單一元素陣列處理', () => {
    const prng = createPRNG(1);
    expect(seededShuffle([], prng)).toEqual([]);
    expect(seededShuffle(['single'], prng)).toEqual(['single']);
  });
});

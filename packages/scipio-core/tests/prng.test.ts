import { describe, it, expect } from 'vitest';
import { generateNumericSeed, createPRNG } from '../src/prng';

describe('src/prng.ts - Mulberry32 PRNG', () => {
  it('generateNumericSeed 應從 64-char hex token 解析出 32-bit 整數', () => {
    const token = '3a88f4cc73a0258f2181a39096f7c1ce0e38ed4be2598080dcd43c8bc40c7988';
    const seed = generateNumericSeed(token);
    expect(seed).toBeTypeOf('number');
    expect(Number.isInteger(seed)).toBe(true);
    expect(seed).toBeGreaterThanOrEqual(0);
    expect(seed).toBeLessThanOrEqual(0xffffffff);
    // 驗證相同字串產生相同數值
    expect(generateNumericSeed(token)).toBe(seed);
  });

  it('相同 seed 呼叫 createPRNG 產生的隨機數序列必須 100% 確定且一致', () => {
    const seed = 123456789;
    const prng1 = createPRNG(seed);
    const prng2 = createPRNG(seed);

    const seq1 = [prng1(), prng1(), prng1(), prng1(), prng1()];
    const seq2 = [prng2(), prng2(), prng2(), prng2(), prng2()];

    expect(seq1).toEqual(seq2);
  });

  it('PRNG 生成的數值必須嚴格落在 [0, 1) 區間內', () => {
    const prng = createPRNG(987654321);
    for (let i = 0; i < 1000; i++) {
      const val = prng();
      expect(val).toBeGreaterThanOrEqual(0);
      expect(val).toBeLessThan(1);
    }
  });

  it('不同 seed 應產生相異的數值序列', () => {
    const prngA = createPRNG(11111);
    const prngB = createPRNG(22222);

    expect(prngA()).not.toBe(prngB());
  });
});

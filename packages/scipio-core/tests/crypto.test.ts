import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { generateLyokoToken } from '../src/crypto';

describe('src/crypto.ts - generateLyokoToken', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('應輸出 64 字元的十六進位 HMAC-SHA256 字串', () => {
    const token = generateLyokoToken('secret-test-key');
    expect(token).toBeTypeOf('string');
    expect(token).toHaveLength(64);
    expect(token).toMatch(/^[0-9a-f]{64}$/);
  });

  it('在相同 30 秒時間視窗內應具備完全的冪等性 (Idempotency)', () => {
    // 1700000010000 / 1000 = 1700000010 (1700000010 % 30 = 0，正好是窗口起點)
    const windowStart = Math.floor(1700000000 / 30) * 30 * 1000;
    vi.setSystemTime(windowStart);

    const token1 = generateLyokoToken('my-secret-key', 30);

    // 在同一個 30s 視窗內推進 10 秒
    vi.setSystemTime(windowStart + 10_000);
    const token2 = generateLyokoToken('my-secret-key', 30);

    // 在同一個 30s 視窗內推進 25 秒
    vi.setSystemTime(windowStart + 25_000);
    const token3 = generateLyokoToken('my-secret-key', 30);

    expect(token1).toBe(token2);
    expect(token1).toBe(token3);
  });

  it('跨入不同時間窗口時應產生不同的 Token', () => {
    const baseTime = 1700000000000;
    vi.setSystemTime(baseTime);
    const tokenA = generateLyokoToken('my-secret-key', 30);

    // 推進超過 30 秒至下一視窗
    vi.setSystemTime(baseTime + 31_000);
    const tokenB = generateLyokoToken('my-secret-key', 30);

    expect(tokenA).not.toBe(tokenB);
  });

  it('相同時間窗口下，不同密鑰應產生不同的 Token', () => {
    vi.setSystemTime(1700000000000);
    const token1 = generateLyokoToken('key-alpha', 30);
    const token2 = generateLyokoToken('key-beta', 30);

    expect(token1).not.toBe(token2);
  });

  it('自訂 timeStepSec 應能正確改變輪替週期', () => {
    const baseTime = 1700000000000;
    vi.setSystemTime(baseTime);
    const token1 = generateLyokoToken('key', 10);

    // 推進 11 秒 (已超過 10s 週期)
    vi.setSystemTime(baseTime + 11_000);
    const token2 = generateLyokoToken('key', 10);

    expect(token1).not.toBe(token2);
  });
});

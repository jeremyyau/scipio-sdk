import { describe, it, expect } from 'vitest';

describe('Intl.Segmenter - CJK, Emojis & Multi-language Tokenization', () => {
  it('繁體中文 / 粵語 (zh-HK) 應能正確分詞且組合後完整還原', () => {
    const text = '專案 SCIPIO 採用伺服器端同構混淆協議，徹底瓦解爬蟲收益！';
    const segmenter = new Intl.Segmenter('zh-HK', { granularity: 'word' });
    const segments = Array.from(segmenter.segment(text)).map((s) => s.segment);

    expect(segments.length).toBeGreaterThan(0);
    // 還原拼接必須無損
    expect(segments.join('')).toBe(text);
    // 應正確識別關鍵術語片段
    expect(segments).toContain('SCIPIO');
  });

  it('日語 (ja-JP) 漢字、平假名與片假名混合分詞還原', () => {
    const text = '吾輩は猫である。名前はまだ無い。SCIPIOプロトコルで保護されています。';
    const segmenter = new Intl.Segmenter('ja-JP', { granularity: 'word' });
    const segments = Array.from(segmenter.segment(text)).map((s) => s.segment);

    expect(segments.join('')).toBe(text);
  });

  it('複雜 Emoji (包含 ZWJ / 膚色修飾符 / 國旗) 斷詞保真度', () => {
    const text = '安全防禦 👨‍👩‍👧‍👦 🚀 🇭🇰 👍🏽 守護原創內容';
    const segmenter = new Intl.Segmenter('zh-HK', { granularity: 'word' });
    const segments = Array.from(segmenter.segment(text)).map((s) => s.segment);

    expect(segments.join('')).toBe(text);
    // ZWJ 家庭 emoji 不應被拆裂
    expect(segments).toContain('👨‍👩‍👧‍👦');
    expect(segments).toContain('🇭🇰');
  });

  it('Grapheme (字元級) 模式切分保真度', () => {
    const text = '零水合防護🛡️';
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    const segments = Array.from(segmenter.segment(text)).map((s) => s.segment);

    expect(segments.join('')).toBe(text);
    expect(segments).toContain('🛡️');
  });
});

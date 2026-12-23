import { NextResponse } from "next/server";
import { Scipio } from "scipio-sdk";

const secretKey =
  process.env.SCIPIO_SECRET_KEY || "scipio-public-playground-secret-key";

const scipio = new Scipio({ secretKey });

const ALLOWED_MODES = new Set(["char", "word", "sentence"] as const);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawContent = typeof body?.content === "string" ? body.content : "";
    const content = rawContent.trim().slice(0, 1500);

    if (!content) {
      return NextResponse.json(
        { error: "Content cannot be empty." },
        { status: 400 },
      );
    }

    const mode = ALLOWED_MODES.has(body?.mode)
      ? (body.mode as "char" | "word" | "sentence")
      : "word";

    const parsedDensity = Number(body?.decoyDensity);
    const decoyDensity = Number.isFinite(parsedDensity)
      ? Math.min(0.6, Math.max(0, parsedDensity))
      : 0.3;

    const locale =
      typeof body?.locale === "string" && body.locale.length <= 16
        ? body.locale
        : undefined;

    const result = scipio.obfuscate(content, {
      mode,
      decoyDensity,
      locale,
    });

    const decoyCount = result.nodes.filter((n) => n.isDecoy).length;
    const realCount = result.nodes.length - decoyCount;

    return NextResponse.json({
      nodes: result.nodes,
      rawScrambledText: result.rawScrambledText,
      stats: {
        realCount,
        decoyCount,
        totalCount: result.nodes.length,
        windowSeconds: 30,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }
}

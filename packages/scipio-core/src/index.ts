import "server-only";
import { ScipioText, ScipioTextProps } from "./react";
import { obfuscateText, ObfuscateOptions, ObfuscateResult } from "./core";

export interface ScipioConfig {
  secretKey: string | undefined;
}

export class Scipio {
  private secretKey: string;

  constructor(config: ScipioConfig) {
    if (typeof window !== "undefined") {
      throw new Error(
        "[Scipio] SECURITY BREACH: SDK initialized on the client side. SCIPIO must only run in Server Components or Node.js backend.",
      );
    }
    if (!config.secretKey) {
      throw new Error(
        "[Scipio] FATAL: secretKey is missing from configuration.",
      );
    }
    this.secretKey = config.secretKey;
  }

  /**
   * Return the React Server Component bound with the secret key.
   */
  public get Text() {
    return (props: Omit<ScipioTextProps, "secretKey">) => {
      return ScipioText({ ...props, secretKey: this.secretKey });
    };
  }

  /**
   * Pure algorithmic obfuscation method.
   */
  public obfuscate(
    content: string,
    options?: Omit<ObfuscateOptions, "secretKey">,
  ): ObfuscateResult {
    return obfuscateText(content, {
      ...options,
      secretKey: this.secretKey,
    });
  }
}

export { obfuscateText, ScipioText };
export type { ScipioTextProps, ObfuscateOptions, ObfuscateResult };

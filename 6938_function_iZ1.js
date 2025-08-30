async function iZ1(A, B, Q) {
  let Z = Q.maxRetries ?? (process.env.CLAUDE_CODE_MAX_RETRIES ? parseInt(process.env.CLAUDE_CODE_MAX_RETRIES, 10) : qb6);
  let G;
  let Y = {
    model: Q.model,
    maxThinkingTokens: Q.maxThinkingTokens
  };
  let I = 0;
  let W = null;
  for (let J = 1; J <= Z + 1; J++) {
    if (Q.signal?.aborted) {
      throw new Error("Operation aborted by user");
    }
    try {
      let X = gQB();
      if (X) {
        throw X;
      }
      if (W === null || G instanceof F4 && G.status === 401 || dQB(G)) {
        W = await A();
      }
      return await B(W, J, Y);
    } catch (X) {
      G = X;
      if (Ob6(X) && !o2() && Os(Q.model)) {
        I++;
        if (I >= Nb6) {
          if (Q.fallbackModel) {
            J1("tengu_api_opus_fallback_triggered", {
              original_model: Q.model,
              fallback_model: Q.fallbackModel,
              provider: $N()
            });
            throw new I_1(Q.model, Q.fallbackModel);
          } else if (!process.env.IS_SANDBOX) {
            J1("tengu_api_custom_529_overloaded_error", {});
            throw new gx(new Error(NC0), Y);
          }
        }
      }
      let F = Rb6(X);
      if (J > Z || (!(X instanceof F4) || !Tb6(X)) && !F) {
        throw new gx(X, Y);
      }
      if (X instanceof F4) {
        let H = mQB(X);
        if (H) {
          let {
            inputTokens: z,
            contextLimit: D
          } = H;
          let C = 1000;
          let w = Math.max(0, D - z - 1000);
          if (w < qC0) {
            w1(new Error(`availableContext ${w} is less than FLOOR_OUTPUT_TOKENS ${qC0}`));
            throw X;
          }
          let L = (Y.maxThinkingTokens || 0) + 1;
          let N = Math.max(qC0, w, L);
          Y.maxTokensOverride = N;
          J1("tengu_max_tokens_context_overflow_adjustment", {
            inputTokens: z,
            contextLimit: D,
            adjustedMaxTokens: N,
            attempt: J
          });
          continue;
        }
      }
      let V = (X.headers?.["retry-after"] || X.headers?.get?.("retry-after")) ?? null;
      let K = Mb6(J, V);
      if (J > 3 && Q.showErrors && X instanceof F4) {
        let H = hQB(X);
        let z = H !== X.message && H.length > 0 ? H : X.message;
        console.error(`  ⎿  ${o1.red(`API ${X.name} (${z}) · Retrying in ${Math.round(K / 1000)} seconds… (attempt ${J}/${Z})${process.env.API_TIMEOUT_MS ? ` · API_TIMEOUT_MS=${process.env.API_TIMEOUT_MS}ms, try increasing it` : ""}`)}`);
        let D = X.cause;
        if (D instanceof Error) {
          console.error(`    ⎿  ${o1.red(`${D.name} (${D.message})${"code" in D ? ` (${D.code})` : ""}`)}`);
        }
      }
      J1("tengu_api_retry", {
        attempt: J,
        delayMs: K,
        error: X.message,
        status: X.status,
        provider: $N()
      });
      await new Promise((H, z) => {
        let D = setTimeout(H, K);
        if (Q.signal) {
          let C = () => {
            clearTimeout(D);
            z(new Error("Operation aborted"));
          };
          if (Q.signal.aborted) {
            C();
            return;
          }
          Q.signal.addEventListener("abort", C, {
            once: true
          });
          setTimeout(() => {
            Q.signal?.removeEventListener("abort", C);
          }, K);
        }
      });
    }
  }
  throw new gx(G, Y);
}
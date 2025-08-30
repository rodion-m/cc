function W_1(A, B, Q) {
  if (A instanceof KP || A instanceof Jw && A.message.toLowerCase().includes("timeout")) {
    return HI({
      content: H_1
    });
  }
  if (A instanceof Error && A.message.includes(NC0)) {
    return HI({
      content: xC0
    });
  }
  if (A instanceof Error && A.message.includes(fe)) {
    return HI({
      content: fe
    });
  }
  if (A instanceof F4 && A.status === 429 && ve(o2())) {
    let Z = A.headers?.get?.("anthropic-ratelimit-unified-representative-claim");
    let G = A.headers?.get?.("anthropic-ratelimit-unified-overage-status");
    if (Z || G) {
      let J = {
        status: "rejected",
        unifiedRateLimitFallbackAvailable: false,
        isUsingOverage: false
      };
      let X = A.headers?.get?.("anthropic-ratelimit-unified-reset");
      if (X) {
        J.resetsAt = Number(X);
      }
      if (Z) {
        J.rateLimitType = Z;
      }
      if (G) {
        J.overageStatus = G;
      }
      let F = A.headers?.get?.("anthropic-ratelimit-unified-overage-reset");
      if (F) {
        J.overageResetsAt = Number(F);
      }
      let V = p40(J);
      if (V) {
        return HI({
          content: V
        });
      }
    }
    let Y = A.headers?.get?.("anthropic-ratelimit-unified-reset");
    let I = Number(Y) || 0;
    let W = `${_C0}|${I}`;
    return HI({
      content: W
    });
  }
  if (A instanceof Error && A.message.includes("prompt is too long")) {
    return HI({
      content: sZ1
    });
  }
  if (A instanceof Error && /maximum of \d+ PDF pages/.test(A.message)) {
    return HI({
      content: fb6
    });
  }
  if (o2() && A instanceof F4 && A.status === 400 && A.message.toLowerCase().includes("invalid model name") && (Os(B) || B === "opus")) {
    return HI({
      content: "Claude Opus is not available with the Claude Pro plan. If you have updated your subscription plan recently, run /logout and /login for the plan to take effect."
    });
  }
  if (A instanceof Error && A.message.includes("Your credit balance is too low")) {
    return HI({
      content: kC0
    });
  }
  if (A instanceof Error && A.message.toLowerCase().includes("x-api-key")) {
    let {
      source: Z
    } = ZV(Q);
    return HI({
      content: Z === "ANTHROPIC_API_KEY" || Z === "apiKeyHelper" ? V_1 : F_1
    });
  }
  if (A instanceof F4 && A.status === 403 && A.message.includes("OAuth token has been revoked")) {
    return HI({
      content: K_1
    });
  }
  if (A instanceof F4 && (A.status === 401 || A.status === 403) && A.message.includes("OAuth authentication is currently not allowed for this organization")) {
    return HI({
      content: hb6
    });
  }
  if (A instanceof F4 && (A.status === 401 || A.status === 403)) {
    return HI({
      content: `${QX}: ${A.message} · Please run /login`
    });
  }
  if (process.env.CLAUDE_CODE_USE_BEDROCK && A instanceof Error && A.message.toLowerCase().includes("model id")) {
    return HI({
      content: `${QX} (${B}): ${A.message}`
    });
  }
  if (A instanceof Error) {
    return HI({
      content: `${QX}: ${A.message}`
    });
  }
  return HI({
    content: QX
  });
}
function aQB(A) {
  let B = A.get("anthropic-ratelimit-unified-status") || "allowed";
  let Q = A.get("anthropic-ratelimit-unified-reset");
  let Z = Q ? Number(Q) : undefined;
  let G = A.get("anthropic-ratelimit-unified-fallback") === "available";
  let Y = A.get("anthropic-ratelimit-unified-representative-claim");
  let I = A.get("anthropic-ratelimit-unified-overage-status");
  let W = A.get("anthropic-ratelimit-unified-overage-reset");
  let J = W ? Number(W) : undefined;
  return {
    status: B,
    resetsAt: Z,
    unifiedRateLimitFallbackAvailable: G,
    ...(Y && {
      rateLimitType: Y
    }),
    ...(I && {
      overageStatus: I
    }),
    ...(J && {
      overageResetsAt: J
    }),
    isUsingOverage: B === "rejected" && (I === "allowed" || I === "allowed_warning")
  };
}
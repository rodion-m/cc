function sQB(A, B, Q, Z) {
  if (!Q.resetsAt) {
    return;
  }
  let G = Uq1();
  if (!A && (G === undefined || G === null) && wN2()) {
    let Y = Q.status === "rejected" && Q.rateLimitType === "seven_day_opus";
    if (Q.unifiedRateLimitFallbackAvailable || Y) {
      Z(true);
      J1("tengu_claude_ai_limits_enable_fallback", {
        reason: Y ? "opus_limit" : "approaching_limit"
      });
      return;
    }
  }
  if (A && B !== undefined && Q.resetsAt !== undefined && Q.resetsAt > B) {
    Z(false);
    J1("tengu_claude_ai_limits_disable_fallback", {});
  }
}
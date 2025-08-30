function yC0(A) {
  Hm = A;
  jC0.forEach(Q => Q(A));
  let B = Math.round((A.resetsAt ? A.resetsAt - Date.now() / 1000 : 0) / 3600);
  J1("tengu_claudeai_limits_status_changed", {
    status: A.status,
    unifiedRateLimitFallbackAvailable: A.unifiedRateLimitFallbackAvailable,
    hoursTillReset: B
  });
}
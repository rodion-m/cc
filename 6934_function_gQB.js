function gQB() {
  if (!uk()) {
    return null;
  }
  let A = n40();
  if (!A) {
    return null;
  }
  let B = A["anthropic-ratelimit-unified-status"];
  let Q = A["anthropic-ratelimit-unified-overage-status"];
  if (B === "rejected" && (!Q || Q === "rejected")) {
    return new F4(429, {
      error: {
        type: "rate_limit_error",
        message: "Rate limit exceeded"
      }
    }, "Rate limit exceeded", new globalThis.Headers(Object.entries(A).filter(([Y, I]) => I !== undefined)));
  }
  return null;
}
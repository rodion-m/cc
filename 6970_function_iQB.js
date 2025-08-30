function iQB(A) {
  try {
    let B = A.headers.get("anthropic-ratelimit-unified-fallback-percentage");
    if (B !== null) {
      let Q = parseFloat(B);
      if (!isNaN(Q) && Q > 0 && Q <= 1) {
        if (V0().fallbackAvailableWarningThreshold !== Q) {
          PA({
            ...V0(),
            fallbackAvailableWarningThreshold: Q
          });
        }
      }
    }
  } catch {}
}
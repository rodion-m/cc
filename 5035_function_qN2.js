function qN2() {
  let B = g2()?.otelHeadersHelper;
  if (!B) {
    return {};
  }
  try {
    let Q = a7(B)?.toString().trim();
    if (!Q) {
      throw new Error("otelHeadersHelper did not return a valid value");
    }
    let Z = JSON.parse(Q);
    if (typeof Z !== "object" || Z === null || Array.isArray(Z)) {
      throw new Error("otelHeadersHelper must return a JSON object with string key-value pairs");
    }
    for (let [G, Y] of Object.entries(Z)) {
      if (typeof Y !== "string") {
        throw new Error(`otelHeadersHelper returned non-string value for key "${G}": ${typeof Y}`);
      }
    }
    return Z;
  } catch (Q) {
    w1(new Error(`Error getting OpenTelemetry headers from otelHeadersHelper (in settings): ${Q instanceof Error ? Q.message : String(Q)}`));
    throw Q;
  }
}
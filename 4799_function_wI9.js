function wI9(A, B) {
  let Q = new Error("Invalid settings");
  let Z = $I9(B.issues);
  JVA.withScope(G => {
    if (A) {
      G.setTag("settings_source", pQ1(A));
    }
    G.setTag("invalid_key", Z);
    G.setContext("validation_error", {
      errorMessage: B.message,
      issues: B.issues
    });
    w1(Q);
  });
  x1(`Invalid settings in ${A || "unknown"} source - key: ${Z}, error: ${B.message}`);
}
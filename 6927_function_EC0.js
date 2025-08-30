function EC0({
  error: A,
  model: B,
  messageCount: Q,
  messageTokens: Z,
  durationMs: G,
  durationMsIncludingRetries: Y,
  attempt: I,
  requestId: W,
  didFallBackToNonStreaming: J,
  promptCategory: X
}) {
  let F = A instanceof Error ? A.message : String(A);
  let V = A instanceof F4 ? String(A.status) : undefined;
  w1(A);
  J1("tengu_api_error", {
    model: B,
    error: F,
    status: V,
    messageCount: Q,
    messageTokens: Z,
    durationMs: G,
    durationMsIncludingRetries: Y,
    attempt: I,
    provider: $N(),
    requestId: W || undefined,
    didFallBackToNonStreaming: J,
    ...(X ? {
      promptCategory: X
    } : {}),
    ...CC0()
  });
  _w("api_error", {
    model: B,
    error: F,
    status_code: String(V),
    duration_ms: String(G),
    attempt: String(I)
  });
}
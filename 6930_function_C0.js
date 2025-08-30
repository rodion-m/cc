function $C0({
  model: A,
  preNormalizedModel: B,
  start: Q,
  startIncludingRetries: Z,
  ttftMs: G,
  usage: Y,
  attempt: I,
  messageCount: W,
  messageTokens: J,
  requestId: X,
  stopReason: F,
  didFallBackToNonStreaming: V,
  promptCategory: K
}) {
  let {
    stickerCostUSD: H,
    costUSD: z,
    durationMs: D,
    durationMsIncludingRetries: C
  } = wb6(B, Y, Q, Z);
  $b6({
    model: A,
    preNormalizedModel: B,
    messageCount: W,
    messageTokens: J,
    usage: Y,
    durationMs: D,
    durationMsIncludingRetries: C,
    attempt: I,
    ttftMs: G,
    requestId: X,
    stopReason: F,
    stickerCostUSD: H,
    costUSD: z,
    didFallBackToNonStreaming: V,
    promptCategory: K
  });
  _w("api_request", {
    model: A,
    input_tokens: String(Y.input_tokens),
    output_tokens: String(Y.output_tokens),
    cache_read_tokens: String(Y.cache_read_input_tokens),
    cache_creation_tokens: String(Y.cache_creation_input_tokens),
    cost_usd: String(z),
    duration_ms: String(D)
  });
}
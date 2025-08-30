function $b6({
  model: A,
  preNormalizedModel: B,
  messageCount: Q,
  messageTokens: Z,
  usage: G,
  durationMs: Y,
  durationMsIncludingRetries: I,
  attempt: W,
  ttftMs: J,
  requestId: X,
  stopReason: F,
  stickerCostUSD: V,
  costUSD: K,
  didFallBackToNonStreaming: H,
  promptCategory: z
}) {
  let D = GC();
  let C = process.argv.includes("-p") || process.argv.includes("--print");
  J1("tengu_api_success", {
    model: A,
    ...(B !== A ? {
      preNormalizedModel: B
    } : {}),
    messageCount: Q,
    messageTokens: Z,
    inputTokens: G.input_tokens,
    outputTokens: G.output_tokens,
    cachedInputTokens: G.cache_read_input_tokens ?? 0,
    uncachedInputTokens: G.cache_creation_input_tokens ?? 0,
    durationMs: Y,
    durationMsIncludingRetries: I,
    attempt: W,
    ttftMs: J ?? undefined,
    provider: $N(),
    requestId: X ?? undefined,
    stop_reason: F ?? undefined,
    stickerCostUSD: V,
    costUSD: K,
    didFallBackToNonStreaming: H,
    isNonInteractiveSession: D,
    print: C,
    isTTY: process.stdout.isTTY ?? false,
    ...(z ? {
      promptCategory: z
    } : {}),
    ...CC0()
  });
}
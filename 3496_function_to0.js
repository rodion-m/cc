async function to0(A, B, Q, Z, G) {
  C2.totalCostUSD += A;
  C2.totalAPIDuration += B;
  C2.totalAPIDurationWithoutRetries += Q;
  let Y = C2.modelUsage[G] ?? {
    inputTokens: 0,
    outputTokens: 0,
    cacheReadInputTokens: 0,
    cacheCreationInputTokens: 0,
    webSearchRequests: 0
  };
  Y.inputTokens += Z.input_tokens;
  Y.outputTokens += Z.output_tokens;
  Y.cacheReadInputTokens += Z.cache_read_input_tokens ?? 0;
  Y.cacheCreationInputTokens += Z.cache_creation_input_tokens ?? 0;
  Y.webSearchRequests += Z.server_tool_use?.web_search_requests ?? 0;
  C2.modelUsage[G] = Y;
}
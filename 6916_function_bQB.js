function bQB(A, B) {
  return B.input_tokens / 1000000 * A.inputTokens + B.output_tokens / 1000000 * A.outputTokens + (B.cache_read_input_tokens ?? 0) / 1000000 * A.promptCacheReadTokens + (B.cache_creation_input_tokens ?? 0) / 1000000 * A.promptCacheWriteTokens + (B.server_tool_use?.web_search_requests ?? 0) * A.webSearchRequests;
}
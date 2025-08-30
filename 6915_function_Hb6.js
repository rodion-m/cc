function Hb6(A, B) {
  return {
    inputTokens: A.inputTokens + B.inputTokens,
    outputTokens: A.outputTokens + B.outputTokens,
    promptCacheWriteTokens: A.promptCacheWriteTokens + B.promptCacheWriteTokens,
    promptCacheReadTokens: A.promptCacheReadTokens + B.promptCacheReadTokens,
    webSearchRequests: A.webSearchRequests + B.webSearchRequests
  };
}
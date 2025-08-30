class Uy1 extends Error {
  tokenCount;
  maxTokens;
  constructor(A, B) {
    super(`File content (${A} tokens) exceeds maximum allowed tokens (${B}). Please use offset and limit parameters to read specific portions of the file, or use the GrepTool to search for specific content.`);
    this.tokenCount = A;
    this.maxTokens = B;
    this.name = "MaxFileReadTokenExceededError";
  }
}
class mZ1 extends Error {
  constructor(A, B) {
    super(`MCP tool "${A}" response (${B} tokens) exceeds maximum allowed tokens (${mD0()}). Please use pagination, filtering, or limit parameters to reduce the response size.`);
    this.name = "MCPContentTooLargeError";
  }
}
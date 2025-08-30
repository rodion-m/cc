class qV extends Error {
  constructor(A, B, Q) {
    super(`MCP error ${A}: ${B}`);
    this.code = A;
    this.data = Q;
    this.name = "McpError";
  }
}
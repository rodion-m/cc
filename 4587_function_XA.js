function _XA(A) {
  if (!A) {
    return "stdio";
  }
  if (A !== "stdio" && A !== "sse" && A !== "http") {
    throw new Error(`Invalid transport type: ${A}. Must be one of: stdio, sse, http`);
  }
  return A;
}
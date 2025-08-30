async function c2B(A, B, Q = fetch) {
  return await SD0(A, {
    "MCP-Protocol-Version": B
  }, Q);
}
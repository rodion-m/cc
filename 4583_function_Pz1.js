function Pz1(A) {
  let B = A.replace(/\s*\(MCP\)\s*$/, "");
  B = B.trim();
  let Q = B.indexOf(" - ");
  if (Q !== -1) {
    return B.substring(Q + 3).trim();
  }
  return B;
}
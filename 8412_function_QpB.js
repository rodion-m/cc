function QpB(A, B = {}) {
  if (A.protocol === "ws:" || A.protocol === "wss:") {
    return new DP0(A, B);
  } else {
    throw new Error(`Unsupported protocol: ${A.protocol}`);
  }
}
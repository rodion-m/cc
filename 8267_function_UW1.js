function UW1(A, B, Q, Z) {
  if (!A.toolDecisions) {
    A.toolDecisions = new Map();
  }
  A.toolDecisions.set(B, {
    source: Z,
    decision: Q,
    timestamp: Date.now()
  });
}
async function $W1(A, B, Q) {
  await _w("tool_decision", {
    decision: B,
    source: Q,
    tool_name: A
  });
}
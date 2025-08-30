function S6A(A, B = {}) {
  let Q = J29(A, {
    streamIsTTY: A && A.isTTY,
    ...B
  });
  return W29(Q);
}
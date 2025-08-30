function yXA(A, B) {
  let Q = {
    ...A
  };
  delete Q[B];
  return Q;
}
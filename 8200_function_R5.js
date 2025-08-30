function _R5(A, B) {
  if (!A) {
    return {
      directory: B || BA(),
      prefix: ""
    };
  }
  let Q = kR5(A, B);
  if (A.endsWith("/") || A.endsWith(SR5)) {
    return {
      directory: Q,
      prefix: ""
    };
  }
  let Z = OR5(Q);
  let G = RR5(A);
  return {
    directory: Z,
    prefix: G
  };
}
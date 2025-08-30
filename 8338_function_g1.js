function _g1(A, B) {
  if (A.length === 0) {
    return "";
  }
  let Q = B === 0 ? undefined : B;
  if (!Q || A.length <= Q) {
    if (A.length === 1) {
      return A[0];
    }
    if (A.length === 2) {
      return `${A[0]} and ${A[1]}`;
    }
    let Y = A[A.length - 1];
    return `${A.slice(0, -1).join(", ")}, and ${Y}`;
  }
  let Z = A.slice(0, Q);
  let G = A.length - Q;
  if (Z.length === 1) {
    return `${Z[0]} and ${G} more`;
  }
  return `${Z.join(", ")}, and ${G} more`;
}
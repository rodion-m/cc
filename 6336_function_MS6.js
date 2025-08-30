function MS6(A) {
  let B = A.match(O1B);
  if (!B || B.index === undefined) {
    return A;
  }
  let Q = A.substring(0, B.index);
  let Z = Q.lastIndexOf("/");
  if (Z === -1) {
    return ".";
  }
  return Q.substring(0, Z) || "/";
}
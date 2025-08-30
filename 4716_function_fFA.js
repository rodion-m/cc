A => {
  if (A === undefined) {
    return bFA;
  }
  if (typeof A === "function") {
    return A;
  }
  if (typeof A === "string") {
    let B = A.trim();
    return Q => Q.basename === B;
  }
  if (Array.isArray(A)) {
    let B = A.map(Q => Q.trim());
    return Q => B.some(Z => Q.basename === Z);
  }
  return bFA;
}
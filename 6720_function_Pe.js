function Pe(A) {
  if (typeof A === "string") {
    return Bx6(A);
  }
  if (Array.isArray(A)) {
    return A.map(Pe);
  }
  if (A !== null && typeof A === "object") {
    let B = {};
    for (let [Q, Z] of Object.entries(A)) {
      B[Pe(Q)] = Pe(Z);
    }
    return B;
  }
  return A;
}
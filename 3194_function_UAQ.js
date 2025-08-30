(A, B, Q, Z) => {
  A.prototype = Object.create(B.prototype, Z);
  A.prototype.constructor = A;
  Object.defineProperty(A, "super", {
    value: B.prototype
  });
  if (Q) {
    Object.assign(A.prototype, Q);
  }
}
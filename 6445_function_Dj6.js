function Dj6(A, B) {
  if (typeof A != "object" || !A) {
    return A;
  }
  var Q = A[Symbol.toPrimitive];
  if (Q !== undefined) {
    var Z = Q.call(A, B || "default");
    if (typeof Z != "object") {
      return Z;
    }
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (B === "string" ? String : Number)(A);
}
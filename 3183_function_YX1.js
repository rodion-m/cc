A => {
  if (IX1(A) !== "object") {
    return false;
  }
  let B = su1(A);
  return (B === null || B === Object.prototype || Object.getPrototypeOf(B) === null) && !(Symbol.toStringTag in A) && !(Symbol.iterator in A);
}
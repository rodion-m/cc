function kA(A, B, Q, Z) {
  if (Q === "a" && !Z) {
    throw new TypeError("Private accessor was defined without a getter");
  }
  if (typeof B === "function" ? A !== B || !Z : !B.has(A)) {
    throw new TypeError("Cannot read private member from an object whose class did not declare it");
  }
  if (Q === "m") {
    return Z;
  } else if (Q === "a") {
    return Z.call(A);
  } else if (Z) {
    return Z.value;
  } else {
    return B.get(A);
  }
}
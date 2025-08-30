function eQ(A, B, Q, Z, G) {
  if (Z === "m") {
    throw new TypeError("Private method is not writable");
  }
  if (Z === "a" && !G) {
    throw new TypeError("Private accessor was defined without a setter");
  }
  if (typeof B === "function" ? A !== B || !G : !B.has(A)) {
    throw new TypeError("Cannot write private member to an object whose class did not declare it");
  }
  if (Z === "a") {
    G.call(A, Q);
  } else if (G) {
    G.value = Q;
  } else {
    B.set(A, Q);
  }
  return Q;
}
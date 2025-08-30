function Q21(A, B, {
  allOwnKeys: Q = false
} = {}) {
  if (A === null || typeof A === "undefined") {
    return;
  }
  let Z;
  let G;
  if (typeof A !== "object") {
    A = [A];
  }
  if (ac(A)) {
    Z = 0;
    G = A.length;
    for (; Z < G; Z++) {
      B.call(null, A[Z], Z, A);
    }
  } else {
    let Y = Q ? Object.getOwnPropertyNames(A) : Object.keys(A);
    let I = Y.length;
    let W;
    for (Z = 0; Z < I; Z++) {
      W = Y[Z];
      B.call(null, A[W], W, A);
    }
  }
}
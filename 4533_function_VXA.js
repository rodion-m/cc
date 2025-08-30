function VXA(A, B) {
  let Q = typeof A === "function" ? A(B) : typeof A === "string" ? {
    message: A
  } : A;
  if (typeof Q === "string") {
    return {
      message: Q
    };
  } else {
    return Q;
  }
}
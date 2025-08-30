function C_6(A) {
  let B = globalThis.DOMException;
  if (typeof B == "function") {
    return new B(A, "SyntaxError");
  } else {
    return new SyntaxError(A);
  }
}
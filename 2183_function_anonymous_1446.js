xk2 => {
  Object.defineProperty(xk2, "__esModule", {
    value: true
  });
  xk2.uint32ArrayFrom = undefined;
  function N96(A) {
    if (!Uint32Array.from) {
      var B = new Uint32Array(A.length);
      var Q = 0;
      while (Q < A.length) {
        B[Q] = A[Q];
        Q += 1;
      }
      return B;
    }
    return Uint32Array.from(A);
  }
  xk2.uint32ArrayFrom = N96;
}
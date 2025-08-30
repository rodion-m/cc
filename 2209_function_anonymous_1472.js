Pv2 => {
  Object.defineProperty(Pv2, "__esModule", {
    value: true
  });
  Pv2.uint32ArrayFrom = undefined;
  function r56(A) {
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
  Pv2.uint32ArrayFrom = r56;
}
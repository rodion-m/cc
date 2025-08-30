Wu2 => {
  Object.defineProperty(Wu2, "__esModule", {
    value: true
  });
  Wu2.uint32ArrayFrom = undefined;
  function uY6(A) {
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
  Wu2.uint32ArrayFrom = uY6;
}
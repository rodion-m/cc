N8B => {
  Object.defineProperty(N8B, "__esModule", {
    value: true
  });
  N8B.nextGreaterSquare = N8B.ldexp = undefined;
  function mu6(A, B) {
    if (A === 0 || A === Number.POSITIVE_INFINITY || A === Number.NEGATIVE_INFINITY || Number.isNaN(A)) {
      return A;
    }
    return A * Math.pow(2, B);
  }
  N8B.ldexp = mu6;
  function du6(A) {
    A--;
    A |= A >> 1;
    A |= A >> 2;
    A |= A >> 4;
    A |= A >> 8;
    A |= A >> 16;
    A++;
    return A;
  }
  N8B.nextGreaterSquare = du6;
}
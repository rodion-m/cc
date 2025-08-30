P2A => {
  Object.defineProperty(P2A, "__esModule", {
    value: true
  });
  P2A.not = undefined;
  function RcQ(A, B) {
    return function (Q, Z) {
      return !A.call(B, Q, Z);
    };
  }
  P2A.not = RcQ;
}
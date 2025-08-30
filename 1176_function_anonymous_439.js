w2A => {
  Object.defineProperty(w2A, "__esModule", {
    value: true
  });
  w2A.argsOrArgArray = undefined;
  var UcQ = Array.isArray;
  function EcQ(A) {
    if (A.length === 1 && UcQ(A[0])) {
      return A[0];
    } else {
      return A;
    }
  }
  w2A.argsOrArgArray = EcQ;
}
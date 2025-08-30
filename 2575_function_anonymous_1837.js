dVB => {
  Object.defineProperty(dVB, "__esModule", {
    value: true
  });
  dVB.identity = dVB.isPromiseLike = undefined;
  var S15 = A => {
    return A !== null && typeof A === "object" && typeof A.then === "function";
  };
  dVB.isPromiseLike = S15;
  function j15(A) {
    return A;
  }
  dVB.identity = j15;
}
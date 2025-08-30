YaA => {
  Object.defineProperty(YaA, "__esModule", {
    value: true
  });
  YaA.enumToMap = undefined;
  function u94(A) {
    let B = {};
    Object.keys(A).forEach(Q => {
      let Z = A[Q];
      if (typeof Z === "number") {
        B[Q] = Z;
      }
    });
    return B;
  }
  YaA.enumToMap = u94;
}
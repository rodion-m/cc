function Oj6(A) {
  return A.map(B => {
    if (B.startsWith("+")) {
      return {
        code: " " + B.slice(1),
        i: 0,
        type: "add",
        originalCode: B.slice(1)
      };
    }
    if (B.startsWith("-")) {
      return {
        code: " " + B.slice(1),
        i: 0,
        type: "remove",
        originalCode: B.slice(1)
      };
    }
    return {
      code: B,
      i: 0,
      type: "nochange",
      originalCode: B
    };
  });
}
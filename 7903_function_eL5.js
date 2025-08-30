function eL5(A, B, Q, Z, G) {
  if (G === "transcript") {
    return true;
  }
  switch (A.type) {
    case "attachment":
      return true;
    case "system":
    case "user":
    case "assistant":
      {
        let Y = BG1(A);
        if (!Y) {
          return true;
        }
        if (Q.has(Y)) {
          return false;
        }
        let I = Z9B(A, B);
        return oQB(I, Z);
      }
    case "progress":
      return false;
  }
}
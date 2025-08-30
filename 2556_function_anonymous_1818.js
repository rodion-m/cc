MFB => {
  Object.defineProperty(MFB, "__esModule", {
    value: true
  });
  MFB.isUrlIgnored = MFB.urlMatches = undefined;
  function LFB(A, B) {
    if (typeof B === "string") {
      return A === B;
    } else {
      return !!A.match(B);
    }
  }
  MFB.urlMatches = LFB;
  function be6(A, B) {
    if (!B) {
      return false;
    }
    for (let Q of B) {
      if (LFB(A, Q)) {
        return true;
      }
    }
    return false;
  }
  MFB.isUrlIgnored = be6;
}
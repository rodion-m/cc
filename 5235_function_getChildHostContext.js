getChildHostContext(A, B) {
    let Q = A.isInsideText;
    let Z = B === "ink-text" || B === "ink-virtual-text";
    if (Q === Z) {
      return A;
    }
    return {
      isInsideText: Z
    };
  }
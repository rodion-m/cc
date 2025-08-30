secondPhasePreProcess(A) {
    for (let B = 0; B < A.length - 1; B++) {
      for (let Q = B + 1; Q < A.length; Q++) {
        let Z = this.partsMatch(A[B], A[Q], !this.preserveMultipleSlashes);
        if (Z) {
          A[B] = [];
          A[Q] = Z;
          break;
        }
      }
    }
    return A.filter(B => B.length);
  }
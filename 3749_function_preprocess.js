preprocess(A) {
    if (this.options.noglobstar) {
      for (let Q = 0; Q < A.length; Q++) {
        for (let Z = 0; Z < A[Q].length; Z++) {
          if (A[Q][Z] === "**") {
            A[Q][Z] = "*";
          }
        }
      }
    }
    let {
      optimizationLevel: B = 1
    } = this.options;
    if (B >= 2) {
      A = this.firstPhasePreProcess(A);
      A = this.secondPhasePreProcess(A);
    } else if (B >= 1) {
      A = this.levelOneOptimize(A);
    } else {
      A = this.adjascentGlobstarOptimize(A);
    }
    return A;
  }
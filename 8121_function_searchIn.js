searchIn(A) {
    let {
      isCaseSensitive: B,
      includeMatches: Q
    } = this.options;
    if (!B) {
      A = A.toLowerCase();
    }
    if (this.pattern === A) {
      let H = {
        isMatch: true,
        score: 0
      };
      if (Q) {
        H.indices = [[0, A.length - 1]];
      }
      return H;
    }
    let {
      location: Z,
      distance: G,
      threshold: Y,
      findAllMatches: I,
      minMatchCharLength: W,
      ignoreLocation: J
    } = this.options;
    let X = [];
    let F = 0;
    let V = false;
    this.chunks.forEach(({
      pattern: H,
      alphabet: z,
      startIndex: D
    }) => {
      let {
        isMatch: C,
        score: w,
        indices: L
      } = XR5(A, H, z, {
        location: Z + D,
        distance: G,
        threshold: Y,
        findAllMatches: I,
        minMatchCharLength: W,
        includeMatches: Q,
        ignoreLocation: J
      });
      if (C) {
        V = true;
      }
      F += w;
      if (C && L) {
        X = [...X, ...L];
      }
    });
    let K = {
      isMatch: V,
      score: V ? F / this.chunks.length : 1
    };
    if (V && Q) {
      K.indices = X;
    }
    return K;
  }
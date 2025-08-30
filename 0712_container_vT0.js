class vT0 {
  constructor(A, {
    location: B = i9.location,
    threshold: Q = i9.threshold,
    distance: Z = i9.distance,
    includeMatches: G = i9.includeMatches,
    findAllMatches: Y = i9.findAllMatches,
    minMatchCharLength: I = i9.minMatchCharLength,
    isCaseSensitive: W = i9.isCaseSensitive,
    ignoreLocation: J = i9.ignoreLocation
  } = {}) {
    this.options = {
      location: B,
      threshold: Q,
      distance: Z,
      includeMatches: G,
      findAllMatches: Y,
      minMatchCharLength: I,
      isCaseSensitive: W,
      ignoreLocation: J
    };
    this.pattern = W ? A : A.toLowerCase();
    this.chunks = [];
    if (!this.pattern.length) {
      return;
    }
    let X = (V, K) => {
      this.chunks.push({
        pattern: V,
        alphabet: FR5(V),
        startIndex: K
      });
    };
    let F = this.pattern.length;
    if (F > cd) {
      let V = 0;
      let K = F % cd;
      let H = F - K;
      while (V < H) {
        X(this.pattern.substr(V, cd), V);
        V += cd;
      }
      if (K) {
        let z = F - cd;
        X(this.pattern.substr(z), z);
      }
    } else {
      X(this.pattern, 0);
    }
  }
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
}
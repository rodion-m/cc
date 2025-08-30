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
class fdB {
  constructor(A, {
    isCaseSensitive: B = i9.isCaseSensitive,
    includeMatches: Q = i9.includeMatches,
    minMatchCharLength: Z = i9.minMatchCharLength,
    ignoreLocation: G = i9.ignoreLocation,
    findAllMatches: Y = i9.findAllMatches,
    location: I = i9.location,
    threshold: W = i9.threshold,
    distance: J = i9.distance
  } = {}) {
    this.query = null;
    this.options = {
      isCaseSensitive: B,
      includeMatches: Q,
      minMatchCharLength: Z,
      findAllMatches: Y,
      ignoreLocation: G,
      location: I,
      threshold: W,
      distance: J
    };
    this.pattern = B ? A : A.toLowerCase();
    this.query = HR5(this.pattern, this.options);
  }
  static condition(A, B) {
    return B.useExtendedSearch;
  }
  searchIn(A) {
    let B = this.query;
    if (!B) {
      return {
        isMatch: false,
        score: 1
      };
    }
    let {
      includeMatches: Q,
      isCaseSensitive: Z
    } = this.options;
    A = Z ? A : A.toLowerCase();
    let G = 0;
    let Y = [];
    let I = 0;
    for (let W = 0, J = B.length; W < J; W += 1) {
      let X = B[W];
      Y.length = 0;
      G = 0;
      for (let F = 0, V = X.length; F < V; F += 1) {
        let K = X[F];
        let {
          isMatch: H,
          indices: z,
          score: D
        } = K.search(A);
        if (H) {
          G += 1;
          I += D;
          if (Q) {
            let C = K.constructor.type;
            if (zR5.has(C)) {
              Y = [...Y, ...z];
            } else {
              Y.push(z);
            }
          }
        } else {
          I = 0;
          G = 0;
          Y.length = 0;
          break;
        }
      }
      if (G) {
        let F = {
          isMatch: true,
          score: I / G
        };
        if (Q) {
          F.indices = Y;
        }
        return F;
      }
    }
    return {
      isMatch: false,
      score: 1
    };
  }
}
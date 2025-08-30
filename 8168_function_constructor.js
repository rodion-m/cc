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
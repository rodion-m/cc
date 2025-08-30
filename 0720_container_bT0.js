class bT0 extends bS {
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
    super(A);
    this._bitapSearch = new vT0(A, {
      location: B,
      threshold: Q,
      distance: Z,
      includeMatches: G,
      findAllMatches: Y,
      minMatchCharLength: I,
      isCaseSensitive: W,
      ignoreLocation: J
    });
  }
  static get type() {
    return "fuzzy";
  }
  static get multiRegex() {
    return /^"(.*)"$/;
  }
  static get singleRegex() {
    return /^(.*)$/;
  }
  search(A) {
    return this._bitapSearch.searchIn(A);
  }
}
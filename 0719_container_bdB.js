class bdB extends bS {
  constructor(A) {
    super(A);
  }
  static get type() {
    return "inverse-suffix-exact";
  }
  static get multiRegex() {
    return /^!"(.*)"\$$/;
  }
  static get singleRegex() {
    return /^!(.*)\$$/;
  }
  search(A) {
    let B = !A.endsWith(this.pattern);
    return {
      isMatch: B,
      score: B ? 0 : 1,
      indices: [0, A.length - 1]
    };
  }
}
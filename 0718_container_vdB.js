class vdB extends bS {
  constructor(A) {
    super(A);
  }
  static get type() {
    return "suffix-exact";
  }
  static get multiRegex() {
    return /^"(.*)"\$$/;
  }
  static get singleRegex() {
    return /^(.*)\$$/;
  }
  search(A) {
    let B = A.endsWith(this.pattern);
    return {
      isMatch: B,
      score: B ? 0 : 1,
      indices: [A.length - this.pattern.length, A.length - 1]
    };
  }
}
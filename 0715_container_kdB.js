class kdB extends bS {
  constructor(A) {
    super(A);
  }
  static get type() {
    return "inverse-exact";
  }
  static get multiRegex() {
    return /^!"(.*)"$/;
  }
  static get singleRegex() {
    return /^!(.*)$/;
  }
  search(A) {
    let Q = A.indexOf(this.pattern) === -1;
    return {
      isMatch: Q,
      score: Q ? 0 : 1,
      indices: [0, A.length - 1]
    };
  }
}
class bS {
  constructor(A) {
    this.pattern = A;
  }
  static isMultiMatch(A) {
    return NdB(A, this.multiRegex);
  }
  static isSingleMatch(A) {
    return NdB(A, this.singleRegex);
  }
  search() {}
}
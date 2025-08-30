class fT0 extends bS {
  constructor(A) {
    super(A);
  }
  static get type() {
    return "include";
  }
  static get multiRegex() {
    return /^'"(.*)"$/;
  }
  static get singleRegex() {
    return /^'(.*)$/;
  }
  search(A) {
    let B = 0;
    let Q;
    let Z = [];
    let G = this.pattern.length;
    while ((Q = A.indexOf(this.pattern, B)) > -1) {
      B = Q + G;
      Z.push([Q, B - 1]);
    }
    let Y = !!Z.length;
    return {
      isMatch: Y,
      score: Y ? 0 : 1,
      indices: Z
    };
  }
}
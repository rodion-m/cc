(b$8, xtA) => {
  var vZ4 = {
    pronoun: "it",
    is: "is",
    was: "was",
    this: "this"
  };
  var bZ4 = {
    pronoun: "they",
    is: "are",
    was: "were",
    this: "these"
  };
  xtA.exports = class A {
    constructor(B, Q) {
      this.singular = B;
      this.plural = Q;
    }
    pluralize(B) {
      let Q = B === 1;
      let Z = Q ? vZ4 : bZ4;
      let G = Q ? this.singular : this.plural;
      return {
        ...Z,
        count: B,
        noun: G
      };
    }
  };
}
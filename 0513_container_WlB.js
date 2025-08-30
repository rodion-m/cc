class WlB {
    constructor(A) {
      this.positiveOptions = new Map();
      this.negativeOptions = new Map();
      this.dualOptions = new Set();
      A.forEach(B => {
        if (B.negate) {
          this.negativeOptions.set(B.attributeName(), B);
        } else {
          this.positiveOptions.set(B.attributeName(), B);
        }
      });
      this.negativeOptions.forEach((B, Q) => {
        if (this.positiveOptions.has(Q)) {
          this.dualOptions.add(Q);
        }
      });
    }
    valueFromOption(A, B) {
      let Q = B.attributeName();
      if (!this.dualOptions.has(Q)) {
        return true;
      }
      let Z = this.negativeOptions.get(Q).presetArg;
      let G = Z !== undefined ? Z : false;
      return B.negate === (G === A);
    }
  }
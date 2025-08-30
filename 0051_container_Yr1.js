class Yr1 {
    constructor(A) {
      if (A.data === undefined) {
        A.data = {};
      }
      this.data = A.data;
      this.isMatchIgnored = false;
    }
    ignoreMatch() {
      this.isMatchIgnored = true;
    }
  }
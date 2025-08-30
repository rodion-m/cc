class j$B extends Qw0 {
    constructor() {
      super(...arguments);
      this.M = 1;
    }
    _() {
      let A = super._();
      this.O();
      A.O();
      return A;
    }
    g() {
      let A = super.g();
      this.O();
      A.O();
      return A;
    }
    O() {
      this.M = 1;
      if (this.i) {
        this.M += this.i.M;
      }
      if (this.h) {
        this.M += this.h.M;
      }
    }
  }
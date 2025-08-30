class bx1 extends J11 {
    constructor(A) {
      super();
      this.creds = A;
    }
    async generateMetadata(A) {
      let B = new l$0.Metadata();
      let Q = await Promise.all(this.creds.map(Z => Z.generateMetadata(A)));
      for (let Z of Q) {
        B.merge(Z);
      }
      return B;
    }
    compose(A) {
      return new bx1(this.creds.concat([A]));
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (A instanceof bx1) {
        return this.creds.every((B, Q) => B._equals(A.creds[Q]));
      } else {
        return false;
      }
    }
  }
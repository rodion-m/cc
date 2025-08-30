class jt2 extends LM6 {
    constructor(A, B) {
      super(A, B);
      let Q = OM6.install(A.preprocessor, MM6, B);
      this.posTracker = Q.posTracker;
    }
  }
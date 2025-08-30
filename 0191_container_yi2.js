class yi2 extends M31 {
    constructor(A) {
      super();
      this.upstream = A ?? new HV0();
    }
    makeLogger(A) {
      let B = this.upstream.makeLogger(A);
      return (Q, ...Z) => {
        let Y = Q.severity ?? Dw.INFO;
        let I = Object.assign({
          severity: Y,
          message: Si2.format(...Z)
        }, Q);
        let W = JSON.stringify(I);
        B(Q, W);
      };
    }
    setFilters() {
      this.upstream.setFilters();
    }
  }
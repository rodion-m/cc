class p$0 extends J11 {
    constructor(A) {
      super();
      this.metadataGenerator = A;
    }
    generateMetadata(A) {
      return new Promise((B, Q) => {
        this.metadataGenerator(A, (Z, G) => {
          if (G !== undefined) {
            B(G);
          } else {
            Q(Z);
          }
        });
      });
    }
    compose(A) {
      return new bx1([this, A]);
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (A instanceof p$0) {
        return this.metadataGenerator === A.metadataGenerator;
      } else {
        return false;
      }
    }
  }
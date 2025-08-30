uEB => {
  Object.defineProperty(uEB, "__esModule", {
    value: true
  });
  uEB.CallCredentials = undefined;
  var l$0 = CF();
  function G45(A) {
    return "getRequestHeaders" in A && typeof A.getRequestHeaders === "function";
  }
  class J11 {
    static createFromMetadataGenerator(A) {
      return new p$0(A);
    }
    static createFromGoogleCredential(A) {
      return J11.createFromMetadataGenerator((B, Q) => {
        let Z;
        if (G45(A)) {
          Z = A.getRequestHeaders(B.service_url);
        } else {
          Z = new Promise((G, Y) => {
            A.getRequestMetadata(B.service_url, (I, W) => {
              if (I) {
                Y(I);
                return;
              }
              if (!W) {
                Y(new Error("Headers not set by metadata plugin"));
                return;
              }
              G(W);
            });
          });
        }
        Z.then(G => {
          let Y = new l$0.Metadata();
          for (let I of Object.keys(G)) {
            Y.add(I, G[I]);
          }
          Q(null, Y);
        }, G => {
          Q(G);
        });
      });
    }
    static createEmpty() {
      return new i$0();
    }
  }
  uEB.CallCredentials = J11;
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
  class i$0 extends J11 {
    generateMetadata(A) {
      return Promise.resolve(new l$0.Metadata());
    }
    compose(A) {
      return A;
    }
    _equals(A) {
      return A instanceof i$0;
    }
  }
}
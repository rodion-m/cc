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
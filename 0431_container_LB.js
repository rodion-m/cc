class $LB extends KY1 {
    constructor(A) {
      super();
      this.maxRecvMessageLength = A;
    }
    compressMessage(A) {
      return new Promise((B, Q) => {
        jv1.gzip(A, (Z, G) => {
          if (Z) {
            Q(Z);
          } else {
            B(G);
          }
        });
      });
    }
    decompressMessage(A) {
      return new Promise((B, Q) => {
        let Z = 0;
        let G = [];
        let Y = jv1.createGunzip();
        Y.on("data", I => {
          G.push(I);
          Z += I.byteLength;
          if (this.maxRecvMessageLength !== -1 && Z > this.maxRecvMessageLength) {
            Y.destroy();
            Q({
              code: T11.Status.RESOURCE_EXHAUSTED,
              details: `Received message that decompresses to a size larger than ${this.maxRecvMessageLength}`
            });
          }
        });
        Y.on("end", () => {
          B(Buffer.concat(G));
        });
        Y.write(A);
        Y.end();
      });
    }
  }
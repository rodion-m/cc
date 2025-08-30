class rEB {
    constructor(A, B) {
      this.connectionOptions = A;
      this.callCredentials = B;
    }
    connect(A) {
      let B = Object.assign({
        socket: A
      }, this.connectionOptions);
      return new Promise((Q, Z) => {
        let G = gG1.connect(B, () => {
          if ((this.connectionOptions.rejectUnauthorized ?? true) && !G.authorized) {
            Z(G.authorizationError);
            return;
          }
          Q({
            socket: G,
            secure: true
          });
        });
        G.on("error", Y => {
          Z(Y);
        });
      });
    }
    waitForReady() {
      return Promise.resolve();
    }
    getCallCredentials() {
      return this.callCredentials;
    }
    destroy() {}
  }
#S() {
    let A = new HQ1(this.#A);
    let B = new HQ1(this.#A);
    this.#w = A;
    this.#O = B;
    this.#k = (G, Y, I = Gi.now()) => {
      B[G] = Y !== 0 ? I : 0;
      A[G] = Y;
      if (Y !== 0 && this.ttlAutopurge) {
        let W = setTimeout(() => {
          if (this.#$(G)) {
            this.#y(this.#V[G], "expire");
          }
        }, Y + 1);
        if (W.unref) {
          W.unref();
        }
      }
    };
    this.#R = G => {
      B[G] = A[G] !== 0 ? Gi.now() : 0;
    };
    this.#I = (G, Y) => {
      if (A[Y]) {
        let I = A[Y];
        let W = B[Y];
        if (!I || !W) {
          return;
        }
        G.ttl = I;
        G.start = W;
        G.now = Q || Z();
        let J = G.now - W;
        G.remainingTTL = I - J;
      }
    };
    let Q = 0;
    let Z = () => {
      let G = Gi.now();
      if (this.ttlResolution > 0) {
        Q = G;
        let Y = setTimeout(() => Q = 0, this.ttlResolution);
        if (Y.unref) {
          Y.unref();
        }
      }
      return G;
    };
    this.getRemainingTTL = G => {
      let Y = this.#X.get(G);
      if (Y === undefined) {
        return 0;
      }
      let I = A[Y];
      let W = B[Y];
      if (!I || !W) {
        return Infinity;
      }
      let J = (Q || Z()) - W;
      return I - J;
    };
    this.#$ = G => {
      let Y = B[G];
      let I = A[G];
      return !!I && !!Y && (Q || Z()) - Y > I;
    };
  }
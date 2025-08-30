Uu0 => {
  Object.defineProperty(Uu0, "__esModule", {
    value: true
  });
  function UIQ(A) {
    let B = [];
    let Q = {};
    return {
      add(Z, G) {
        while (B.length >= A) {
          let Y = B.shift();
          if (Y !== undefined) {
            delete Q[Y];
          }
        }
        if (Q[Z]) {
          this.delete(Z);
        }
        B.push(Z);
        Q[Z] = G;
      },
      clear() {
        Q = {};
        B = [];
      },
      get(Z) {
        return Q[Z];
      },
      size() {
        return B.length;
      },
      delete(Z) {
        if (!Q[Z]) {
          return false;
        }
        delete Q[Z];
        for (let G = 0; G < B.length; G++) {
          if (B[G] === Z) {
            B.splice(G, 1);
            break;
          }
        }
        return true;
      }
    };
  }
  Uu0.makeFifoCache = UIQ;
}
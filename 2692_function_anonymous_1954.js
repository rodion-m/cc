hEB => {
  Object.defineProperty(hEB, "__esModule", {
    value: true
  });
  hEB.Metadata = undefined;
  var s95 = I3();
  var r95 = d6();
  var o95 = _x1();
  var t95 = /^[0-9a-z_.-]+$/;
  var e95 = /^[ -~]*$/;
  function A45(A) {
    return t95.test(A);
  }
  function B45(A) {
    return e95.test(A);
  }
  function fEB(A) {
    return A.endsWith("-bin");
  }
  function Q45(A) {
    return !A.startsWith("grpc-");
  }
  function xx1(A) {
    return A.toLowerCase();
  }
  function bEB(A, B) {
    if (!A45(A)) {
      throw new Error("Metadata key \"" + A + "\" contains illegal characters");
    }
    if (B !== null && B !== undefined) {
      if (fEB(A)) {
        if (!Buffer.isBuffer(B)) {
          throw new Error("keys that end with '-bin' must have Buffer values");
        }
      } else {
        if (Buffer.isBuffer(B)) {
          throw new Error("keys that don't end with '-bin' must have String values");
        }
        if (!B45(B)) {
          throw new Error("Metadata string value \"" + B + "\" contains illegal characters");
        }
      }
    }
  }
  class vx1 {
    constructor(A = {}) {
      this.internalRepr = new Map();
      this.options = A;
    }
    set(A, B) {
      A = xx1(A);
      bEB(A, B);
      this.internalRepr.set(A, [B]);
    }
    add(A, B) {
      A = xx1(A);
      bEB(A, B);
      let Q = this.internalRepr.get(A);
      if (Q === undefined) {
        this.internalRepr.set(A, [B]);
      } else {
        Q.push(B);
      }
    }
    remove(A) {
      A = xx1(A);
      this.internalRepr.delete(A);
    }
    get(A) {
      A = xx1(A);
      return this.internalRepr.get(A) || [];
    }
    getMap() {
      let A = {};
      for (let [B, Q] of this.internalRepr) {
        if (Q.length > 0) {
          let Z = Q[0];
          A[B] = Buffer.isBuffer(Z) ? Buffer.from(Z) : Z;
        }
      }
      return A;
    }
    clone() {
      let A = new vx1(this.options);
      let B = A.internalRepr;
      for (let [Q, Z] of this.internalRepr) {
        let G = Z.map(Y => {
          if (Buffer.isBuffer(Y)) {
            return Buffer.from(Y);
          } else {
            return Y;
          }
        });
        B.set(Q, G);
      }
      return A;
    }
    merge(A) {
      for (let [B, Q] of A.internalRepr) {
        let Z = (this.internalRepr.get(B) || []).concat(Q);
        this.internalRepr.set(B, Z);
      }
    }
    setOptions(A) {
      this.options = A;
    }
    getOptions() {
      return this.options;
    }
    toHttp2Headers() {
      let A = {};
      for (let [B, Q] of this.internalRepr) {
        A[B] = Q.map(Z45);
      }
      return A;
    }
    toJSON() {
      let A = {};
      for (let [B, Q] of this.internalRepr) {
        A[B] = Q;
      }
      return A;
    }
    static fromHttp2Headers(A) {
      let B = new vx1();
      for (let Q of Object.keys(A)) {
        if (Q.charAt(0) === ":") {
          continue;
        }
        let Z = A[Q];
        try {
          if (fEB(Q)) {
            if (Array.isArray(Z)) {
              Z.forEach(G => {
                B.add(Q, Buffer.from(G, "base64"));
              });
            } else if (Z !== undefined) {
              if (Q45(Q)) {
                Z.split(",").forEach(G => {
                  B.add(Q, Buffer.from(G.trim(), "base64"));
                });
              } else {
                B.add(Q, Buffer.from(Z, "base64"));
              }
            }
          } else if (Array.isArray(Z)) {
            Z.forEach(G => {
              B.add(Q, G);
            });
          } else if (Z !== undefined) {
            B.add(Q, Z);
          }
        } catch (G) {
          let Y = `Failed to add metadata entry ${Q}: ${Z}. ${o95.getErrorMessage(G)}. For more information see https://github.com/grpc/grpc-node/issues/1173`;
          s95.log(r95.LogVerbosity.ERROR, Y);
        }
      }
      return B;
    }
  }
  hEB.Metadata = vx1;
  var Z45 = A => {
    if (Buffer.isBuffer(A)) {
      return A.toString("base64");
    } else {
      return A;
    }
  };
}
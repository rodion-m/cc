(cH8, GOA) => {
  var {
    defineProperty: HU1,
    getOwnPropertyDescriptor: _P9,
    getOwnPropertyNames: xP9
  } = Object;
  var vP9 = Object.prototype.hasOwnProperty;
  var QOA = (A, B) => HU1(A, "name", {
    value: B,
    configurable: true
  });
  var bP9 = (A, B) => {
    for (var Q in B) {
      HU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var fP9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of xP9(B)) {
        if (!vP9.call(A, G) && G !== Q) {
          HU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = _P9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var hP9 = A => fP9(HU1({}, "__esModule", {
    value: true
  }), A);
  var ZOA = {};
  bP9(ZOA, {
    Hash: () => mP9
  });
  GOA.exports = hP9(ZOA);
  var U10 = GZ();
  var gP9 = mB();
  var uP9 = X1("buffer");
  var BOA = X1("crypto");
  var mP9 = class {
    static {
      QOA(this, "Hash");
    }
    constructor(A, B) {
      this.algorithmIdentifier = A;
      this.secret = B;
      this.reset();
    }
    update(A, B) {
      this.hash.update(gP9.toUint8Array(E10(A, B)));
    }
    digest() {
      return Promise.resolve(this.hash.digest());
    }
    reset() {
      this.hash = this.secret ? BOA.createHmac(this.algorithmIdentifier, E10(this.secret)) : BOA.createHash(this.algorithmIdentifier);
    }
  };
  function E10(A, B) {
    if (uP9.Buffer.isBuffer(A)) {
      return A;
    }
    if (typeof A === "string") {
      return U10.fromString(A, B);
    }
    if (ArrayBuffer.isView(A)) {
      return U10.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength);
    }
    return U10.fromArrayBuffer(A);
  }
  QOA(E10, "castSourceData");
}
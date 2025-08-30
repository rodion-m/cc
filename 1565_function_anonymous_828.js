(SV8, IEA) => {
  var {
    defineProperty: VC1,
    getOwnPropertyDescriptor: sD9,
    getOwnPropertyNames: rD9
  } = Object;
  var oD9 = Object.prototype.hasOwnProperty;
  var Ph = (A, B) => VC1(A, "name", {
    value: B,
    configurable: true
  });
  var tD9 = (A, B) => {
    for (var Q in B) {
      VC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var eD9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of rD9(B)) {
        if (!oD9.call(A, G) && G !== Q) {
          VC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = sD9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var AC9 = A => eD9(VC1({}, "__esModule", {
    value: true
  }), A);
  var YEA = {};
  tD9(YEA, {
    CredentialsProviderError: () => BC9,
    ProviderError: () => KC1,
    TokenProviderError: () => QC9,
    chain: () => ZC9,
    fromStatic: () => GC9,
    memoize: () => YC9
  });
  IEA.exports = AC9(YEA);
  var KC1 = class A extends Error {
    constructor(B, Q = true) {
      let Z;
      let G = true;
      if (typeof Q === "boolean") {
        Z = undefined;
        G = Q;
      } else if (Q != null && typeof Q === "object") {
        Z = Q.logger;
        G = Q.tryNextLink ?? true;
      }
      super(B);
      this.name = "ProviderError";
      this.tryNextLink = G;
      Object.setPrototypeOf(this, A.prototype);
      Z?.debug?.(`@smithy/property-provider ${G ? "->" : "(!)"} ${B}`);
    }
    static {
      Ph(this, "ProviderError");
    }
    static from(B, Q = true) {
      return Object.assign(new this(B.message, Q), B);
    }
  };
  var BC9 = class A extends KC1 {
    constructor(B, Q = true) {
      super(B, Q);
      this.name = "CredentialsProviderError";
      Object.setPrototypeOf(this, A.prototype);
    }
    static {
      Ph(this, "CredentialsProviderError");
    }
  };
  var QC9 = class A extends KC1 {
    constructor(B, Q = true) {
      super(B, Q);
      this.name = "TokenProviderError";
      Object.setPrototypeOf(this, A.prototype);
    }
    static {
      Ph(this, "TokenProviderError");
    }
  };
  var ZC9 = Ph((...A) => async () => {
    if (A.length === 0) {
      throw new KC1("No providers in chain");
    }
    let B;
    for (let Q of A) {
      try {
        return await Q();
      } catch (Z) {
        B = Z;
        if (Z?.tryNextLink) {
          continue;
        }
        throw Z;
      }
    }
    throw B;
  }, "chain");
  var GC9 = Ph(A => () => Promise.resolve(A), "fromStatic");
  var YC9 = Ph((A, B, Q) => {
    let Z;
    let G;
    let Y;
    let I = false;
    let W = Ph(async () => {
      if (!G) {
        G = A();
      }
      try {
        Z = await G;
        Y = true;
        I = false;
      } finally {
        G = undefined;
      }
      return Z;
    }, "coalesceProvider");
    if (B === undefined) {
      return async J => {
        if (!Y || J?.forceRefresh) {
          Z = await W();
        }
        return Z;
      };
    }
    return async J => {
      if (!Y || J?.forceRefresh) {
        Z = await W();
      }
      if (I) {
        return Z;
      }
      if (Q && !Q(Z)) {
        I = true;
        return Z;
      }
      if (B(Z)) {
        await W();
        return Z;
      }
      return Z;
    };
  }, "memoize");
}
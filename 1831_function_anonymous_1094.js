(p$8, KeA) => {
  var {
    kConstruct: FG4
  } = VZ();
  var {
    kEnumerableProperty: Ws
  } = s4();
  var {
    iteratorMixin: VG4,
    isValidHeaderName: O61,
    isValidHeaderValue: WeA
  } = $z();
  var {
    webidl: W5
  } = gJ();
  var J40 = X1("node:assert");
  var yw1 = X1("node:util");
  var QI = Symbol("headers map");
  var Nz = Symbol("headers map sorted");
  function IeA(A) {
    return A === 10 || A === 13 || A === 9 || A === 32;
  }
  function JeA(A) {
    let B = 0;
    let Q = A.length;
    while (Q > B && IeA(A.charCodeAt(Q - 1))) {
      --Q;
    }
    while (Q > B && IeA(A.charCodeAt(B))) {
      ++B;
    }
    if (B === 0 && Q === A.length) {
      return A;
    } else {
      return A.substring(B, Q);
    }
  }
  function XeA(A, B) {
    if (Array.isArray(B)) {
      for (let Q = 0; Q < B.length; ++Q) {
        let Z = B[Q];
        if (Z.length !== 2) {
          throw W5.errors.exception({
            header: "Headers constructor",
            message: `expected name/value pair to be length 2, found ${Z.length}.`
          });
        }
        X40(A, Z[0], Z[1]);
      }
    } else if (typeof B === "object" && B !== null) {
      let Q = Object.keys(B);
      for (let Z = 0; Z < Q.length; ++Z) {
        X40(A, Q[Z], B[Q[Z]]);
      }
    } else {
      throw W5.errors.conversionFailed({
        prefix: "Headers constructor",
        argument: "Argument 1",
        types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
      });
    }
  }
  function X40(A, B, Q) {
    Q = JeA(Q);
    if (!O61(B)) {
      throw W5.errors.invalidArgument({
        prefix: "Headers.append",
        value: B,
        type: "header name"
      });
    } else if (!WeA(Q)) {
      throw W5.errors.invalidArgument({
        prefix: "Headers.append",
        value: Q,
        type: "header value"
      });
    }
    if (VeA(A) === "immutable") {
      throw new TypeError("immutable");
    }
    return F40(A).append(B, Q, false);
  }
  function FeA(A, B) {
    if (A[0] < B[0]) {
      return -1;
    } else {
      return 1;
    }
  }
  class kw1 {
    cookies = null;
    constructor(A) {
      if (A instanceof kw1) {
        this[QI] = new Map(A[QI]);
        this[Nz] = A[Nz];
        this.cookies = A.cookies === null ? null : [...A.cookies];
      } else {
        this[QI] = new Map(A);
        this[Nz] = null;
      }
    }
    contains(A, B) {
      return this[QI].has(B ? A : A.toLowerCase());
    }
    clear() {
      this[QI].clear();
      this[Nz] = null;
      this.cookies = null;
    }
    append(A, B, Q) {
      this[Nz] = null;
      let Z = Q ? A : A.toLowerCase();
      let G = this[QI].get(Z);
      if (G) {
        let Y = Z === "cookie" ? "; " : ", ";
        this[QI].set(Z, {
          name: G.name,
          value: `${G.value}${Y}${B}`
        });
      } else {
        this[QI].set(Z, {
          name: A,
          value: B
        });
      }
      if (Z === "set-cookie") {
        (this.cookies ??= []).push(B);
      }
    }
    set(A, B, Q) {
      this[Nz] = null;
      let Z = Q ? A : A.toLowerCase();
      if (Z === "set-cookie") {
        this.cookies = [B];
      }
      this[QI].set(Z, {
        name: A,
        value: B
      });
    }
    delete(A, B) {
      this[Nz] = null;
      if (!B) {
        A = A.toLowerCase();
      }
      if (A === "set-cookie") {
        this.cookies = null;
      }
      this[QI].delete(A);
    }
    get(A, B) {
      return this[QI].get(B ? A : A.toLowerCase())?.value ?? null;
    }
    *[Symbol.iterator]() {
      for (let {
        0: A,
        1: {
          value: B
        }
      } of this[QI]) {
        yield [A, B];
      }
    }
    get entries() {
      let A = {};
      if (this[QI].size !== 0) {
        for (let {
          name: B,
          value: Q
        } of this[QI].values()) {
          A[B] = Q;
        }
      }
      return A;
    }
    rawValues() {
      return this[QI].values();
    }
    get entriesList() {
      let A = [];
      if (this[QI].size !== 0) {
        for (let {
          0: B,
          1: {
            name: Q,
            value: Z
          }
        } of this[QI]) {
          if (B === "set-cookie") {
            for (let G of this.cookies) {
              A.push([Q, G]);
            }
          } else {
            A.push([Q, Z]);
          }
        }
      }
      return A;
    }
    toSortedArray() {
      let A = this[QI].size;
      let B = new Array(A);
      if (A <= 32) {
        if (A === 0) {
          return B;
        }
        let Q = this[QI][Symbol.iterator]();
        let Z = Q.next().value;
        B[0] = [Z[0], Z[1].value];
        J40(Z[1].value !== null);
        for (let G = 1, Y = 0, I = 0, W = 0, J = 0, X, F; G < A; ++G) {
          F = Q.next().value;
          X = B[G] = [F[0], F[1].value];
          J40(X[1] !== null);
          W = 0;
          I = G;
          while (W < I) {
            J = W + (I - W >> 1);
            if (B[J][0] <= X[0]) {
              W = J + 1;
            } else {
              I = J;
            }
          }
          if (G !== J) {
            Y = G;
            while (Y > W) {
              B[Y] = B[--Y];
            }
            B[W] = X;
          }
        }
        if (!Q.next().done) {
          throw new TypeError("Unreachable");
        }
        return B;
      } else {
        let Q = 0;
        for (let {
          0: Z,
          1: {
            value: G
          }
        } of this[QI]) {
          B[Q++] = [Z, G];
          J40(G !== null);
        }
        return B.sort(FeA);
      }
    }
  }
  class sX {
    #A;
    #B;
    constructor(A = undefined) {
      W5.util.markAsUncloneable(this);
      if (A === FG4) {
        return;
      }
      this.#B = new kw1();
      this.#A = "none";
      if (A !== undefined) {
        A = W5.converters.HeadersInit(A, "Headers contructor", "init");
        XeA(this, A);
      }
    }
    append(A, B) {
      W5.brandCheck(this, sX);
      W5.argumentLengthCheck(arguments, 2, "Headers.append");
      let Q = "Headers.append";
      A = W5.converters.ByteString(A, Q, "name");
      B = W5.converters.ByteString(B, Q, "value");
      return X40(this, A, B);
    }
    delete(A) {
      W5.brandCheck(this, sX);
      W5.argumentLengthCheck(arguments, 1, "Headers.delete");
      let B = "Headers.delete";
      A = W5.converters.ByteString(A, B, "name");
      if (!O61(A)) {
        throw W5.errors.invalidArgument({
          prefix: "Headers.delete",
          value: A,
          type: "header name"
        });
      }
      if (this.#A === "immutable") {
        throw new TypeError("immutable");
      }
      if (!this.#B.contains(A, false)) {
        return;
      }
      this.#B.delete(A, false);
    }
    get(A) {
      W5.brandCheck(this, sX);
      W5.argumentLengthCheck(arguments, 1, "Headers.get");
      let B = "Headers.get";
      A = W5.converters.ByteString(A, B, "name");
      if (!O61(A)) {
        throw W5.errors.invalidArgument({
          prefix: B,
          value: A,
          type: "header name"
        });
      }
      return this.#B.get(A, false);
    }
    has(A) {
      W5.brandCheck(this, sX);
      W5.argumentLengthCheck(arguments, 1, "Headers.has");
      let B = "Headers.has";
      A = W5.converters.ByteString(A, B, "name");
      if (!O61(A)) {
        throw W5.errors.invalidArgument({
          prefix: B,
          value: A,
          type: "header name"
        });
      }
      return this.#B.contains(A, false);
    }
    set(A, B) {
      W5.brandCheck(this, sX);
      W5.argumentLengthCheck(arguments, 2, "Headers.set");
      let Q = "Headers.set";
      A = W5.converters.ByteString(A, Q, "name");
      B = W5.converters.ByteString(B, Q, "value");
      B = JeA(B);
      if (!O61(A)) {
        throw W5.errors.invalidArgument({
          prefix: Q,
          value: A,
          type: "header name"
        });
      } else if (!WeA(B)) {
        throw W5.errors.invalidArgument({
          prefix: Q,
          value: B,
          type: "header value"
        });
      }
      if (this.#A === "immutable") {
        throw new TypeError("immutable");
      }
      this.#B.set(A, B, false);
    }
    getSetCookie() {
      W5.brandCheck(this, sX);
      let A = this.#B.cookies;
      if (A) {
        return [...A];
      }
      return [];
    }
    get [Nz]() {
      if (this.#B[Nz]) {
        return this.#B[Nz];
      }
      let A = [];
      let B = this.#B.toSortedArray();
      let Q = this.#B.cookies;
      if (Q === null || Q.length === 1) {
        return this.#B[Nz] = B;
      }
      for (let Z = 0; Z < B.length; ++Z) {
        let {
          0: G,
          1: Y
        } = B[Z];
        if (G === "set-cookie") {
          for (let I = 0; I < Q.length; ++I) {
            A.push([G, Q[I]]);
          }
        } else {
          A.push([G, Y]);
        }
      }
      return this.#B[Nz] = A;
    }
    [yw1.inspect.custom](A, B) {
      B.depth ??= A;
      return `Headers ${yw1.formatWithOptions(B, this.#B.entries)}`;
    }
    static getHeadersGuard(A) {
      return A.#A;
    }
    static setHeadersGuard(A, B) {
      A.#A = B;
    }
    static getHeadersList(A) {
      return A.#B;
    }
    static setHeadersList(A, B) {
      A.#B = B;
    }
  }
  var {
    getHeadersGuard: VeA,
    setHeadersGuard: KG4,
    getHeadersList: F40,
    setHeadersList: HG4
  } = sX;
  Reflect.deleteProperty(sX, "getHeadersGuard");
  Reflect.deleteProperty(sX, "setHeadersGuard");
  Reflect.deleteProperty(sX, "getHeadersList");
  Reflect.deleteProperty(sX, "setHeadersList");
  VG4("Headers", sX, Nz, 0, 1);
  Object.defineProperties(sX.prototype, {
    append: Ws,
    delete: Ws,
    get: Ws,
    has: Ws,
    set: Ws,
    getSetCookie: Ws,
    [Symbol.toStringTag]: {
      value: "Headers",
      configurable: true
    },
    [yw1.inspect.custom]: {
      enumerable: false
    }
  });
  W5.converters.HeadersInit = function (A, B, Q) {
    if (W5.util.Type(A) === "Object") {
      let Z = Reflect.get(A, Symbol.iterator);
      if (!yw1.types.isProxy(A) && Z === sX.prototype.entries) {
        try {
          return F40(A).entriesList;
        } catch {}
      }
      if (typeof Z === "function") {
        return W5.converters["sequence<sequence<ByteString>>"](A, B, Q, Z.bind(A));
      }
      return W5.converters["record<ByteString, ByteString>"](A, B, Q);
    }
    throw W5.errors.conversionFailed({
      prefix: "Headers constructor",
      argument: "Argument 1",
      types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
    });
  };
  KeA.exports = {
    fill: XeA,
    compareHeaderName: FeA,
    Headers: sX,
    HeadersList: kw1,
    getHeadersGuard: VeA,
    setHeadersGuard: KG4,
    setHeadersList: HG4,
    getHeadersList: F40
  };
}
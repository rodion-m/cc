wD6 => {
  var oK = uS1();
  var x7 = dS1();
  var ED6 = Wp2();
  var Xp2 = x7.newObjectInRealm;
  var HY = x7.implSymbol;
  var Fp2 = x7.ctorRegistrySymbol;
  wD6.is = A => {
    return x7.isObject(A) && x7.hasOwn(A, HY) && A[HY] instanceof Ix.implementation;
  };
  wD6.isImpl = A => {
    return x7.isObject(A) && A instanceof Ix.implementation;
  };
  wD6.convert = (A, B, {
    context: Q = "The provided value"
  } = {}) => {
    if (wD6.is(B)) {
      return x7.implForWrapper(B);
    }
    throw new A.TypeError(`${Q} is not of type 'URLSearchParams'.`);
  };
  wD6.createDefaultIterator = (A, B, Q) => {
    let G = A[Fp2]["URLSearchParams Iterator"];
    let Y = Object.create(G);
    Object.defineProperty(Y, x7.iterInternalSymbol, {
      value: {
        target: B,
        kind: Q,
        index: 0
      },
      configurable: true
    });
    return Y;
  };
  function Vp2(A, B) {
    let Q;
    if (B !== undefined) {
      Q = B.prototype;
    }
    if (!x7.isObject(Q)) {
      Q = A[Fp2].URLSearchParams.prototype;
    }
    return Object.create(Q);
  }
  wD6.create = (A, B, Q) => {
    let Z = Vp2(A);
    return wD6.setup(Z, A, B, Q);
  };
  wD6.createImpl = (A, B, Q) => {
    let Z = wD6.create(A, B, Q);
    return x7.implForWrapper(Z);
  };
  wD6._internalSetup = (A, B) => {};
  wD6.setup = (A, B, Q = [], Z = {}) => {
    Z.wrapper = A;
    wD6._internalSetup(A, B);
    Object.defineProperty(A, HY, {
      value: new Ix.implementation(B, Q, Z),
      configurable: true
    });
    A[HY][x7.wrapperSymbol] = A;
    if (Ix.init) {
      Ix.init(A[HY]);
    }
    return A;
  };
  wD6.new = (A, B) => {
    let Q = Vp2(A, B);
    wD6._internalSetup(Q, A);
    Object.defineProperty(Q, HY, {
      value: Object.create(Ix.implementation.prototype),
      configurable: true
    });
    Q[HY][x7.wrapperSymbol] = Q;
    if (Ix.init) {
      Ix.init(Q[HY]);
    }
    return Q[HY];
  };
  var $D6 = new Set(["Window", "Worker"]);
  wD6.install = (A, B) => {
    if (!B.some(G => $D6.has(G))) {
      return;
    }
    let Q = x7.initCtorRegistry(A);
    class Z {
      constructor() {
        let G = [];
        {
          let Y = arguments[0];
          if (Y !== undefined) {
            if (x7.isObject(Y)) {
              if (Y[Symbol.iterator] !== undefined) {
                if (!x7.isObject(Y)) {
                  throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence is not an iterable object.");
                } else {
                  let I = [];
                  let W = Y;
                  for (let J of W) {
                    if (!x7.isObject(J)) {
                      throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element is not an iterable object.");
                    } else {
                      let X = [];
                      let F = J;
                      for (let V of F) {
                        V = oK.USVString(V, {
                          context: "Failed to construct 'URLSearchParams': parameter 1 sequence's element's element",
                          globals: A
                        });
                        X.push(V);
                      }
                      J = X;
                    }
                    I.push(J);
                  }
                  Y = I;
                }
              } else if (!x7.isObject(Y)) {
                throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 record is not an object.");
              } else {
                let I = Object.create(null);
                for (let W of Reflect.ownKeys(Y)) {
                  let J = Object.getOwnPropertyDescriptor(Y, W);
                  if (J && J.enumerable) {
                    let X = W;
                    X = oK.USVString(X, {
                      context: "Failed to construct 'URLSearchParams': parameter 1 record's key",
                      globals: A
                    });
                    let F = Y[W];
                    F = oK.USVString(F, {
                      context: "Failed to construct 'URLSearchParams': parameter 1 record's value",
                      globals: A
                    });
                    I[X] = F;
                  }
                }
                Y = I;
              }
            } else {
              Y = oK.USVString(Y, {
                context: "Failed to construct 'URLSearchParams': parameter 1",
                globals: A
              });
            }
          } else {
            Y = "";
          }
          G.push(Y);
        }
        return wD6.setup(Object.create(new.target.prototype), A, G);
      }
      append(G, Y) {
        let I = this ?? A;
        if (!wD6.is(I)) {
          throw new A.TypeError("'append' called on an object that is not a valid instance of URLSearchParams.");
        }
        if (arguments.length < 2) {
          throw new A.TypeError(`Failed to execute 'append' on 'URLSearchParams': 2 arguments required, but only ${arguments.length} present.`);
        }
        let W = [];
        {
          let J = arguments[0];
          J = oK.USVString(J, {
            context: "Failed to execute 'append' on 'URLSearchParams': parameter 1",
            globals: A
          });
          W.push(J);
        }
        {
          let J = arguments[1];
          J = oK.USVString(J, {
            context: "Failed to execute 'append' on 'URLSearchParams': parameter 2",
            globals: A
          });
          W.push(J);
        }
        return x7.tryWrapperForImpl(I[HY].append(...W));
      }
      delete(G) {
        let Y = this ?? A;
        if (!wD6.is(Y)) {
          throw new A.TypeError("'delete' called on an object that is not a valid instance of URLSearchParams.");
        }
        if (arguments.length < 1) {
          throw new A.TypeError(`Failed to execute 'delete' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
        }
        let I = [];
        {
          let W = arguments[0];
          W = oK.USVString(W, {
            context: "Failed to execute 'delete' on 'URLSearchParams': parameter 1",
            globals: A
          });
          I.push(W);
        }
        {
          let W = arguments[1];
          if (W !== undefined) {
            W = oK.USVString(W, {
              context: "Failed to execute 'delete' on 'URLSearchParams': parameter 2",
              globals: A
            });
          }
          I.push(W);
        }
        return x7.tryWrapperForImpl(Y[HY].delete(...I));
      }
      get(G) {
        let Y = this ?? A;
        if (!wD6.is(Y)) {
          throw new A.TypeError("'get' called on an object that is not a valid instance of URLSearchParams.");
        }
        if (arguments.length < 1) {
          throw new A.TypeError(`Failed to execute 'get' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
        }
        let I = [];
        {
          let W = arguments[0];
          W = oK.USVString(W, {
            context: "Failed to execute 'get' on 'URLSearchParams': parameter 1",
            globals: A
          });
          I.push(W);
        }
        return Y[HY].get(...I);
      }
      getAll(G) {
        let Y = this ?? A;
        if (!wD6.is(Y)) {
          throw new A.TypeError("'getAll' called on an object that is not a valid instance of URLSearchParams.");
        }
        if (arguments.length < 1) {
          throw new A.TypeError(`Failed to execute 'getAll' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
        }
        let I = [];
        {
          let W = arguments[0];
          W = oK.USVString(W, {
            context: "Failed to execute 'getAll' on 'URLSearchParams': parameter 1",
            globals: A
          });
          I.push(W);
        }
        return x7.tryWrapperForImpl(Y[HY].getAll(...I));
      }
      has(G) {
        let Y = this ?? A;
        if (!wD6.is(Y)) {
          throw new A.TypeError("'has' called on an object that is not a valid instance of URLSearchParams.");
        }
        if (arguments.length < 1) {
          throw new A.TypeError(`Failed to execute 'has' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
        }
        let I = [];
        {
          let W = arguments[0];
          W = oK.USVString(W, {
            context: "Failed to execute 'has' on 'URLSearchParams': parameter 1",
            globals: A
          });
          I.push(W);
        }
        {
          let W = arguments[1];
          if (W !== undefined) {
            W = oK.USVString(W, {
              context: "Failed to execute 'has' on 'URLSearchParams': parameter 2",
              globals: A
            });
          }
          I.push(W);
        }
        return Y[HY].has(...I);
      }
      set(G, Y) {
        let I = this ?? A;
        if (!wD6.is(I)) {
          throw new A.TypeError("'set' called on an object that is not a valid instance of URLSearchParams.");
        }
        if (arguments.length < 2) {
          throw new A.TypeError(`Failed to execute 'set' on 'URLSearchParams': 2 arguments required, but only ${arguments.length} present.`);
        }
        let W = [];
        {
          let J = arguments[0];
          J = oK.USVString(J, {
            context: "Failed to execute 'set' on 'URLSearchParams': parameter 1",
            globals: A
          });
          W.push(J);
        }
        {
          let J = arguments[1];
          J = oK.USVString(J, {
            context: "Failed to execute 'set' on 'URLSearchParams': parameter 2",
            globals: A
          });
          W.push(J);
        }
        return x7.tryWrapperForImpl(I[HY].set(...W));
      }
      sort() {
        let G = this ?? A;
        if (!wD6.is(G)) {
          throw new A.TypeError("'sort' called on an object that is not a valid instance of URLSearchParams.");
        }
        return x7.tryWrapperForImpl(G[HY].sort());
      }
      toString() {
        let G = this ?? A;
        if (!wD6.is(G)) {
          throw new A.TypeError("'toString' called on an object that is not a valid instance of URLSearchParams.");
        }
        return G[HY].toString();
      }
      keys() {
        if (!wD6.is(this)) {
          throw new A.TypeError("'keys' called on an object that is not a valid instance of URLSearchParams.");
        }
        return wD6.createDefaultIterator(A, this, "key");
      }
      values() {
        if (!wD6.is(this)) {
          throw new A.TypeError("'values' called on an object that is not a valid instance of URLSearchParams.");
        }
        return wD6.createDefaultIterator(A, this, "value");
      }
      entries() {
        if (!wD6.is(this)) {
          throw new A.TypeError("'entries' called on an object that is not a valid instance of URLSearchParams.");
        }
        return wD6.createDefaultIterator(A, this, "key+value");
      }
      forEach(G) {
        if (!wD6.is(this)) {
          throw new A.TypeError("'forEach' called on an object that is not a valid instance of URLSearchParams.");
        }
        if (arguments.length < 1) {
          throw new A.TypeError("Failed to execute 'forEach' on 'iterable': 1 argument required, but only 0 present.");
        }
        G = ED6.convert(A, G, {
          context: "Failed to execute 'forEach' on 'iterable': The callback provided as parameter 1"
        });
        let Y = arguments[1];
        let I = Array.from(this[HY]);
        let W = 0;
        while (W < I.length) {
          let [J, X] = I[W].map(x7.tryWrapperForImpl);
          G.call(Y, X, J, this);
          I = Array.from(this[HY]);
          W++;
        }
      }
      get size() {
        let G = this ?? A;
        if (!wD6.is(G)) {
          throw new A.TypeError("'get size' called on an object that is not a valid instance of URLSearchParams.");
        }
        return G[HY].size;
      }
    }
    Object.defineProperties(Z.prototype, {
      append: {
        enumerable: true
      },
      delete: {
        enumerable: true
      },
      get: {
        enumerable: true
      },
      getAll: {
        enumerable: true
      },
      has: {
        enumerable: true
      },
      set: {
        enumerable: true
      },
      sort: {
        enumerable: true
      },
      toString: {
        enumerable: true
      },
      keys: {
        enumerable: true
      },
      values: {
        enumerable: true
      },
      entries: {
        enumerable: true
      },
      forEach: {
        enumerable: true
      },
      size: {
        enumerable: true
      },
      [Symbol.toStringTag]: {
        value: "URLSearchParams",
        configurable: true
      },
      [Symbol.iterator]: {
        value: Z.prototype.entries,
        configurable: true,
        writable: true
      }
    });
    Q.URLSearchParams = Z;
    Q["URLSearchParams Iterator"] = Object.create(Q["%IteratorPrototype%"], {
      [Symbol.toStringTag]: {
        configurable: true,
        value: "URLSearchParams Iterator"
      }
    });
    x7.define(Q["URLSearchParams Iterator"], {
      next() {
        let G = this && this[x7.iterInternalSymbol];
        if (!G) {
          throw new A.TypeError("next() called on a value that is not a URLSearchParams iterator object");
        }
        let {
          target: Y,
          kind: I,
          index: W
        } = G;
        let J = Array.from(Y[HY]);
        let X = J.length;
        if (W >= X) {
          return Xp2(A, {
            value: undefined,
            done: true
          });
        }
        let F = J[W];
        G.index = W + 1;
        return Xp2(A, x7.iteratorResult(F.map(x7.tryWrapperForImpl), I));
      }
    });
    Object.defineProperty(A, "URLSearchParams", {
      configurable: true,
      writable: true,
      value: Z
    });
  };
  var Ix = Jp2();
}
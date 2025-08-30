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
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
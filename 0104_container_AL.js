class AL {
    constructor(A) {
      o7.util.markAsUncloneable(this);
      if (A !== undefined) {
        throw o7.errors.conversionFailed({
          prefix: "FormData constructor",
          argument: "Argument 1",
          types: ["undefined"]
        });
      }
      this[tF] = [];
    }
    append(A, B, Q = undefined) {
      o7.brandCheck(this, AL);
      let Z = "FormData.append";
      o7.argumentLengthCheck(arguments, 2, Z);
      if (arguments.length === 3 && !s$1(B)) {
        throw new TypeError("Failed to execute 'append' on 'FormData': parameter 2 is not of type 'Blob'");
      }
      A = o7.converters.USVString(A, Z, "name");
      B = s$1(B) ? o7.converters.Blob(B, Z, "value", {
        strict: false
      }) : o7.converters.USVString(B, Z, "value");
      Q = arguments.length === 3 ? o7.converters.USVString(Q, Z, "filename") : undefined;
      let G = sQ0(A, B, Q);
      this[tF].push(G);
    }
    delete(A) {
      o7.brandCheck(this, AL);
      let B = "FormData.delete";
      o7.argumentLengthCheck(arguments, 1, B);
      A = o7.converters.USVString(A, B, "name");
      this[tF] = this[tF].filter(Q => Q.name !== A);
    }
    get(A) {
      o7.brandCheck(this, AL);
      let B = "FormData.get";
      o7.argumentLengthCheck(arguments, 1, B);
      A = o7.converters.USVString(A, B, "name");
      let Q = this[tF].findIndex(Z => Z.name === A);
      if (Q === -1) {
        return null;
      }
      return this[tF][Q].value;
    }
    getAll(A) {
      o7.brandCheck(this, AL);
      let B = "FormData.getAll";
      o7.argumentLengthCheck(arguments, 1, B);
      A = o7.converters.USVString(A, B, "name");
      return this[tF].filter(Q => Q.name === A).map(Q => Q.value);
    }
    has(A) {
      o7.brandCheck(this, AL);
      let B = "FormData.has";
      o7.argumentLengthCheck(arguments, 1, B);
      A = o7.converters.USVString(A, B, "name");
      return this[tF].findIndex(Q => Q.name === A) !== -1;
    }
    set(A, B, Q = undefined) {
      o7.brandCheck(this, AL);
      let Z = "FormData.set";
      o7.argumentLengthCheck(arguments, 2, Z);
      if (arguments.length === 3 && !s$1(B)) {
        throw new TypeError("Failed to execute 'set' on 'FormData': parameter 2 is not of type 'Blob'");
      }
      A = o7.converters.USVString(A, Z, "name");
      B = s$1(B) ? o7.converters.Blob(B, Z, "name", {
        strict: false
      }) : o7.converters.USVString(B, Z, "name");
      Q = arguments.length === 3 ? o7.converters.USVString(Q, Z, "name") : undefined;
      let G = sQ0(A, B, Q);
      let Y = this[tF].findIndex(I => I.name === A);
      if (Y !== -1) {
        this[tF] = [...this[tF].slice(0, Y), G, ...this[tF].slice(Y + 1).filter(I => I.name !== A)];
      } else {
        this[tF].push(G);
      }
    }
    [VsA.inspect.custom](A, B) {
      let Q = this[tF].reduce((G, Y) => {
        if (G[Y.name]) {
          if (Array.isArray(G[Y.name])) {
            G[Y.name].push(Y.value);
          } else {
            G[Y.name] = [G[Y.name], Y.value];
          }
        } else {
          G[Y.name] = Y.value;
        }
        return G;
      }, {
        __proto__: null
      });
      B.depth ??= A;
      B.colors ??= true;
      let Z = VsA.formatWithOptions(B, Q);
      return `FormData ${Z.slice(Z.indexOf("]") + 2)}`;
    }
  }
parse(A, B, Q) {
    if (typeof A === "string") {
      t1.currentParseCallback = W => A.slice(W);
    } else if (typeof A === "function") {
      t1.currentParseCallback = A;
    } else {
      throw new Error("Argument must be a string or a function");
    }
    if (Q?.progressCallback) {
      t1.currentProgressCallback = Q.progressCallback;
    } else {
      t1.currentProgressCallback = null;
    }
    if (this.logCallback) {
      t1.currentLogCallback = this.logCallback;
      t1._ts_parser_enable_logger_wasm(this[0], 1);
    } else {
      t1.currentLogCallback = null;
      t1._ts_parser_enable_logger_wasm(this[0], 0);
    }
    let Z = 0;
    let G = 0;
    if (Q?.includedRanges) {
      Z = Q.includedRanges.length;
      G = t1._calloc(Z, a31);
      let W = G;
      for (let J = 0; J < Z; J++) {
        Jo2(W, Q.includedRanges[J]);
        W += a31;
      }
    }
    let Y = t1._ts_parser_parse_wasm(this[0], this[1], B ? B[0] : 0, G, Z);
    if (!Y) {
      t1.currentParseCallback = null;
      t1.currentLogCallback = null;
      t1.currentProgressCallback = null;
      return null;
    }
    if (!this.language) {
      throw new Error("Parser must have a language to parse");
    }
    let I = new kN6($x, Y, this.language, t1.currentParseCallback);
    t1.currentParseCallback = null;
    t1.currentLogCallback = null;
    t1.currentProgressCallback = null;
    return I;
  }
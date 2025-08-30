(G$8, XsA) => {
  var {
    Blob: b64,
    File: f64
  } = X1("node:buffer");
  var {
    kState: ZT
  } = wk();
  var {
    webidl: tN
  } = gJ();
  class eN {
    constructor(A, B, Q = {}) {
      let Z = B;
      let G = Q.type;
      let Y = Q.lastModified ?? Date.now();
      this[ZT] = {
        blobLike: A,
        name: Z,
        type: G,
        lastModified: Y
      };
    }
    stream(...A) {
      tN.brandCheck(this, eN);
      return this[ZT].blobLike.stream(...A);
    }
    arrayBuffer(...A) {
      tN.brandCheck(this, eN);
      return this[ZT].blobLike.arrayBuffer(...A);
    }
    slice(...A) {
      tN.brandCheck(this, eN);
      return this[ZT].blobLike.slice(...A);
    }
    text(...A) {
      tN.brandCheck(this, eN);
      return this[ZT].blobLike.text(...A);
    }
    get size() {
      tN.brandCheck(this, eN);
      return this[ZT].blobLike.size;
    }
    get type() {
      tN.brandCheck(this, eN);
      return this[ZT].blobLike.type;
    }
    get name() {
      tN.brandCheck(this, eN);
      return this[ZT].name;
    }
    get lastModified() {
      tN.brandCheck(this, eN);
      return this[ZT].lastModified;
    }
    get [Symbol.toStringTag]() {
      return "File";
    }
  }
  tN.converters.Blob = tN.interfaceConverter(b64);
  function h64(A) {
    return A instanceof f64 || A && (typeof A.stream === "function" || typeof A.arrayBuffer === "function") && A[Symbol.toStringTag] === "File";
  }
  XsA.exports = {
    FileLike: eN,
    isFileLike: h64
  };
}
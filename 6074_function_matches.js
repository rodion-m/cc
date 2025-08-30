matches(A, B = {}) {
    let Q = B.startPosition ?? Ex;
    let Z = B.endPosition ?? Ex;
    let G = B.startIndex ?? 0;
    let Y = B.endIndex ?? 0;
    let I = B.matchLimit ?? 4294967295;
    let W = B.maxStartDepth ?? 4294967295;
    let J = B.timeoutMicros ?? 0;
    let X = B.progressCallback;
    if (typeof I !== "number") {
      throw new Error("Arguments must be numbers");
    }
    this.matchLimit = I;
    if (Y !== 0 && G > Y) {
      throw new Error("`startIndex` cannot be greater than `endIndex`");
    }
    if (Z !== Ex && (Q.row > Z.row || Q.row === Z.row && Q.column > Z.column)) {
      throw new Error("`startPosition` cannot be greater than `endPosition`");
    }
    if (X) {
      t1.currentQueryProgressCallback = X;
    }
    Y4(A);
    t1._ts_query_matches_wasm(this[0], A.tree[0], Q.row, Q.column, Z.row, Z.column, G, Y, I, W, J);
    let F = t1.getValue(fB, "i32");
    let V = t1.getValue(fB + ZQ, "i32");
    let K = t1.getValue(fB + ZQ * 2, "i32");
    let H = new Array(F);
    this.exceededMatchLimit = Boolean(K);
    let z = 0;
    let D = V;
    for (let C = 0; C < F; C++) {
      let w = t1.getValue(D, "i32");
      D += ZQ;
      let L = t1.getValue(D, "i32");
      D += ZQ;
      let N = new Array(L);
      D = AH0(this, A.tree, D, w, N);
      if (this.textPredicates[w].every(T => T(N))) {
        H[z] = {
          pattern: w,
          patternIndex: w,
          captures: N
        };
        let T = this.setProperties[w];
        H[z].setProperties = T;
        let M = this.assertedProperties[w];
        H[z].assertedProperties = M;
        let P = this.refutedProperties[w];
        H[z].refutedProperties = P;
        z++;
      }
    }
    H.length = z;
    t1._free(V);
    t1.currentQueryProgressCallback = null;
    return H;
  }
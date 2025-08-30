getChangedRanges(B) {
    if (!(B instanceof A)) {
      throw new TypeError("Argument must be a Tree");
    }
    t1._ts_tree_get_changed_ranges_wasm(this[0], B[0]);
    let Q = t1.getValue(fB, "i32");
    let Z = t1.getValue(fB + ZQ, "i32");
    let G = new Array(Q);
    if (Q > 0) {
      let Y = Z;
      for (let I = 0; I < Q; I++) {
        G[I] = mj1(Y);
        Y += a31;
      }
      t1._free(Z);
    }
    return G;
  }
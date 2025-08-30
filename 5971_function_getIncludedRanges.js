getIncludedRanges() {
    t1._ts_tree_included_ranges_wasm(this[0]);
    let B = t1.getValue(fB, "i32");
    let Q = t1.getValue(fB + ZQ, "i32");
    let Z = new Array(B);
    if (B > 0) {
      let G = Q;
      for (let Y = 0; Y < B; Y++) {
        Z[Y] = mj1(G);
        G += a31;
      }
      t1._free(Q);
    }
    return Z;
  }
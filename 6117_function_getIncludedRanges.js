getIncludedRanges() {
    t1._ts_parser_included_ranges_wasm(this[0]);
    let A = t1.getValue(fB, "i32");
    let B = t1.getValue(fB + ZQ, "i32");
    let Q = new Array(A);
    if (A > 0) {
      let Z = B;
      for (let G = 0; G < A; G++) {
        Q[G] = mj1(Z);
        Z += a31;
      }
      t1._free(B);
    }
    return Q;
  }
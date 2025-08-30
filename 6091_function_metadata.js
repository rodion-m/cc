get metadata() {
    t1._ts_language_metadata(this[0]);
    let B = t1.getValue(fB, "i32");
    let Q = t1.getValue(fB + ZQ, "i32");
    if (B === 0) {
      return null;
    }
    return Fo2(Q);
  }
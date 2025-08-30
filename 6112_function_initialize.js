initialize() {
    if (!$o2()) {
      throw new Error("cannot construct a Parser before calling `init()`");
    }
    t1._ts_parser_new_wasm();
    this[0] = t1.getValue(fB, "i32");
    this[1] = t1.getValue(fB + ZQ, "i32");
  }
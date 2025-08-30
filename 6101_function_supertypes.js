get supertypes() {
    t1._ts_language_supertypes_wasm(this[0]);
    let B = t1.getValue(fB, "i32");
    let Q = t1.getValue(fB + ZQ, "i32");
    let Z = new Array(B);
    if (B > 0) {
      let G = Q;
      for (let Y = 0; Y < B; Y++) {
        Z[Y] = t1.getValue(G, "i16");
        G += Yo2;
      }
    }
    return Z;
  }
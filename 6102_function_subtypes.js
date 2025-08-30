subtypes(B) {
    t1._ts_language_subtypes_wasm(this[0], B);
    let Q = t1.getValue(fB, "i32");
    let Z = t1.getValue(fB + ZQ, "i32");
    let G = new Array(Q);
    if (Q > 0) {
      let Y = Z;
      for (let I = 0; I < Q; I++) {
        G[I] = t1.getValue(Y, "i16");
        Y += Yo2;
      }
    }
    return G;
  }
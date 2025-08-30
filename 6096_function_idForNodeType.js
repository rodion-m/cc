idForNodeType(B, Q) {
    let Z = t1.lengthBytesUTF8(B);
    let G = t1._malloc(Z + 1);
    t1.stringToUTF8(B, G, Z + 1);
    let Y = t1._ts_language_symbol_for_name(this[0], G, Z, Q ? 1 : 0);
    t1._free(G);
    return Y || null;
  }
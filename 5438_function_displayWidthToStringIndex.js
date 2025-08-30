displayWidthToStringIndex(A, B) {
    if (B <= 0) {
      return 0;
    }
    if (!A) {
      return 0;
    }
    if (A === this.text) {
      return this.offsetAtDisplayWidth(B);
    }
    let Q = 0;
    let Z = 0;
    for (let {
      segment: G,
      index: Y
    } of KW0.segment(A)) {
      let I = B3(G);
      if (Q + I > B) {
        break;
      }
      Q += I;
      Z = Y + G.length;
    }
    return Z;
  }
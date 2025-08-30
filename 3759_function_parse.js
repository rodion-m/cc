parse(A) {
    VQ1(A);
    let B = this.options;
    if (A === "**") {
      return OJ;
    }
    if (A === "") {
      return "";
    }
    let Q;
    let Z = null;
    if (Q = A.match(tB9)) {
      Z = B.dot ? AQ9 : eB9;
    } else if (Q = A.match(dB9)) {
      Z = (B.nocase ? B.dot ? iB9 : pB9 : B.dot ? lB9 : cB9)(Q[1]);
    } else if (Q = A.match(BQ9)) {
      Z = (B.nocase ? B.dot ? ZQ9 : QQ9 : B.dot ? GQ9 : YQ9)(Q);
    } else if (Q = A.match(nB9)) {
      Z = B.dot ? sB9 : aB9;
    } else if (Q = A.match(rB9)) {
      Z = oB9;
    }
    let G = MJ.fromGlob(A, this.options).toMMPattern();
    if (Z && typeof G === "object") {
      Reflect.defineProperty(G, "test", {
        value: Z
      });
    }
    return G;
  }
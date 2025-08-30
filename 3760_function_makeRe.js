makeRe() {
    if (this.regexp || this.regexp === false) {
      return this.regexp;
    }
    let A = this.set;
    if (!A.length) {
      this.regexp = false;
      return this.regexp;
    }
    let B = this.options;
    let Q = B.noglobstar ? JQ9 : B.dot ? XQ9 : FQ9;
    let Z = new Set(B.nocase ? ["i"] : []);
    let G = A.map(W => {
      let J = W.map(X => {
        if (X instanceof RegExp) {
          for (let F of X.flags.split("")) {
            Z.add(F);
          }
        }
        if (typeof X === "string") {
          return DQ9(X);
        } else if (X === OJ) {
          return OJ;
        } else {
          return X._src;
        }
      });
      J.forEach((X, F) => {
        let V = J[F + 1];
        let K = J[F - 1];
        if (X !== OJ || K === OJ) {
          return;
        }
        if (K === undefined) {
          if (V !== undefined && V !== OJ) {
            J[F + 1] = "(?:\\/|" + Q + "\\/)?" + V;
          } else {
            J[F] = Q;
          }
        } else if (V === undefined) {
          J[F - 1] = K + "(?:\\/|" + Q + ")?";
        } else if (V !== OJ) {
          J[F - 1] = K + "(?:\\/|\\/" + Q + "\\/)" + V;
          J[F + 1] = OJ;
        }
      });
      return J.filter(X => X !== OJ).join("/");
    }).join("|");
    let [Y, I] = A.length > 1 ? ["(?:", ")"] : ["", ""];
    G = "^" + Y + G + I + "$";
    if (this.negate) {
      G = "^(?!" + G + ").+$";
    }
    try {
      this.regexp = new RegExp(G, [...Z].join(""));
    } catch (W) {
      this.regexp = false;
    }
    return this.regexp;
  }
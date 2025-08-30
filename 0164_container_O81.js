class O81 {
    constructor(A, B) {
      B = js4(B);
      if (A instanceof O81) {
        if (A.loose === !!B.loose && A.includePrerelease === !!B.includePrerelease) {
          return A;
        } else {
          return new O81(A.raw, B);
        }
      }
      if (A instanceof hY0) {
        this.raw = A.value;
        this.set = [[A]];
        this.formatted = undefined;
        return this;
      }
      this.options = B;
      this.loose = !!B.loose;
      this.includePrerelease = !!B.includePrerelease;
      this.raw = A.trim().replace(Ps4, " ");
      this.set = this.raw.split("||").map(Q => this.parseRange(Q.trim())).filter(Q => Q.length);
      if (!this.set.length) {
        throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      }
      if (this.set.length > 1) {
        let Q = this.set[0];
        this.set = this.set.filter(Z => !eL2(Z[0]));
        if (this.set.length === 0) {
          this.set = [Q];
        } else if (this.set.length > 1) {
          for (let Z of this.set) {
            if (Z.length === 1 && fs4(Z[0])) {
              this.set = [Z];
              break;
            }
          }
        }
      }
      this.formatted = undefined;
    }
    get range() {
      if (this.formatted === undefined) {
        this.formatted = "";
        for (let A = 0; A < this.set.length; A++) {
          if (A > 0) {
            this.formatted += "||";
          }
          let B = this.set[A];
          for (let Q = 0; Q < B.length; Q++) {
            if (Q > 0) {
              this.formatted += " ";
            }
            this.formatted += B[Q].toString().trim();
          }
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(A) {
      let Q = ((this.options.includePrerelease && vs4) | (this.options.loose && bs4)) + ":" + A;
      let Z = tL2.get(Q);
      if (Z) {
        return Z;
      }
      let G = this.options.loose;
      let Y = G ? aK[GV.HYPHENRANGELOOSE] : aK[GV.HYPHENRANGE];
      A = A.replace(Y, ns4(this.options.includePrerelease));
      _3("hyphen replace", A);
      A = A.replace(aK[GV.COMPARATORTRIM], ks4);
      _3("comparator trim", A);
      A = A.replace(aK[GV.TILDETRIM], _s4);
      _3("tilde trim", A);
      A = A.replace(aK[GV.CARETTRIM], xs4);
      _3("caret trim", A);
      let I = A.split(" ").map(F => hs4(F, this.options)).join(" ").split(/\s+/).map(F => is4(F, this.options));
      if (G) {
        I = I.filter(F => {
          _3("loose invalid filter", F, this.options);
          return !!F.match(aK[GV.COMPARATORLOOSE]);
        });
      }
      _3("range list", I);
      let W = new Map();
      let J = I.map(F => new hY0(F, this.options));
      for (let F of J) {
        if (eL2(F)) {
          return [F];
        }
        W.set(F.value, F);
      }
      if (W.size > 1 && W.has("")) {
        W.delete("");
      }
      let X = [...W.values()];
      tL2.set(Q, X);
      return X;
    }
    intersects(A, B) {
      if (!(A instanceof O81)) {
        throw new TypeError("a Range is required");
      }
      return this.set.some(Q => {
        return AM2(Q, B) && A.set.some(Z => {
          return AM2(Z, B) && Q.every(G => {
            return Z.every(Y => {
              return G.intersects(Y, B);
            });
          });
        });
      });
    }
    test(A) {
      if (!A) {
        return false;
      }
      if (typeof A === "string") {
        try {
          A = new ys4(A, this.options);
        } catch (B) {
          return false;
        }
      }
      for (let B = 0; B < this.set.length; B++) {
        if (as4(this.set[B], A, this.options)) {
          return true;
        }
      }
      return false;
    }
  }
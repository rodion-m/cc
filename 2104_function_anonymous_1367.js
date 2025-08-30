(xy8, BM2) => {
  var Ps4 = /\s+/g;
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
  BM2.exports = O81;
  var Ss4 = oL2();
  var tL2 = new Ss4();
  var js4 = eM1();
  var hY0 = R81();
  var _3 = N81();
  var ys4 = IF();
  var {
    safeRe: aK,
    t: GV,
    comparatorTrimReplace: ks4,
    tildeTrimReplace: _s4,
    caretTrimReplace: xs4
  } = $o();
  var {
    FLAG_INCLUDE_PRERELEASE: vs4,
    FLAG_LOOSE: bs4
  } = q81();
  var eL2 = A => A.value === "<0.0.0-0";
  var fs4 = A => A.value === "";
  var AM2 = (A, B) => {
    let Q = true;
    let Z = A.slice();
    let G = Z.pop();
    while (Q && Z.length) {
      Q = Z.every(Y => {
        return G.intersects(Y, B);
      });
      G = Z.pop();
    }
    return Q;
  };
  var hs4 = (A, B) => {
    _3("comp", A, B);
    A = ms4(A, B);
    _3("caret", A);
    A = gs4(A, B);
    _3("tildes", A);
    A = cs4(A, B);
    _3("xrange", A);
    A = ps4(A, B);
    _3("stars", A);
    return A;
  };
  var YV = A => !A || A.toLowerCase() === "x" || A === "*";
  var gs4 = (A, B) => {
    return A.trim().split(/\s+/).map(Q => us4(Q, B)).join(" ");
  };
  var us4 = (A, B) => {
    let Q = B.loose ? aK[GV.TILDELOOSE] : aK[GV.TILDE];
    return A.replace(Q, (Z, G, Y, I, W) => {
      _3("tilde", A, Z, G, Y, I, W);
      let J;
      if (YV(G)) {
        J = "";
      } else if (YV(Y)) {
        J = `>=${G}.0.0 <${+G + 1}.0.0-0`;
      } else if (YV(I)) {
        J = `>=${G}.${Y}.0 <${G}.${+Y + 1}.0-0`;
      } else if (W) {
        _3("replaceTilde pr", W);
        J = `>=${G}.${Y}.${I}-${W} <${G}.${+Y + 1}.0-0`;
      } else {
        J = `>=${G}.${Y}.${I} <${G}.${+Y + 1}.0-0`;
      }
      _3("tilde return", J);
      return J;
    });
  };
  var ms4 = (A, B) => {
    return A.trim().split(/\s+/).map(Q => ds4(Q, B)).join(" ");
  };
  var ds4 = (A, B) => {
    _3("caret", A, B);
    let Q = B.loose ? aK[GV.CARETLOOSE] : aK[GV.CARET];
    let Z = B.includePrerelease ? "-0" : "";
    return A.replace(Q, (G, Y, I, W, J) => {
      _3("caret", A, G, Y, I, W, J);
      let X;
      if (YV(Y)) {
        X = "";
      } else if (YV(I)) {
        X = `>=${Y}.0.0${Z} <${+Y + 1}.0.0-0`;
      } else if (YV(W)) {
        if (Y === "0") {
          X = `>=${Y}.${I}.0${Z} <${Y}.${+I + 1}.0-0`;
        } else {
          X = `>=${Y}.${I}.0${Z} <${+Y + 1}.0.0-0`;
        }
      } else if (J) {
        _3("replaceCaret pr", J);
        if (Y === "0") {
          if (I === "0") {
            X = `>=${Y}.${I}.${W}-${J} <${Y}.${I}.${+W + 1}-0`;
          } else {
            X = `>=${Y}.${I}.${W}-${J} <${Y}.${+I + 1}.0-0`;
          }
        } else {
          X = `>=${Y}.${I}.${W}-${J} <${+Y + 1}.0.0-0`;
        }
      } else {
        _3("no pr");
        if (Y === "0") {
          if (I === "0") {
            X = `>=${Y}.${I}.${W}${Z} <${Y}.${I}.${+W + 1}-0`;
          } else {
            X = `>=${Y}.${I}.${W}${Z} <${Y}.${+I + 1}.0-0`;
          }
        } else {
          X = `>=${Y}.${I}.${W} <${+Y + 1}.0.0-0`;
        }
      }
      _3("caret return", X);
      return X;
    });
  };
  var cs4 = (A, B) => {
    _3("replaceXRanges", A, B);
    return A.split(/\s+/).map(Q => ls4(Q, B)).join(" ");
  };
  var ls4 = (A, B) => {
    A = A.trim();
    let Q = B.loose ? aK[GV.XRANGELOOSE] : aK[GV.XRANGE];
    return A.replace(Q, (Z, G, Y, I, W, J) => {
      _3("xRange", A, Z, G, Y, I, W, J);
      let X = YV(Y);
      let F = X || YV(I);
      let V = F || YV(W);
      let K = V;
      if (G === "=" && K) {
        G = "";
      }
      J = B.includePrerelease ? "-0" : "";
      if (X) {
        if (G === ">" || G === "<") {
          Z = "<0.0.0-0";
        } else {
          Z = "*";
        }
      } else if (G && K) {
        if (F) {
          I = 0;
        }
        W = 0;
        if (G === ">") {
          G = ">=";
          if (F) {
            Y = +Y + 1;
            I = 0;
            W = 0;
          } else {
            I = +I + 1;
            W = 0;
          }
        } else if (G === "<=") {
          G = "<";
          if (F) {
            Y = +Y + 1;
          } else {
            I = +I + 1;
          }
        }
        if (G === "<") {
          J = "-0";
        }
        Z = `${G + Y}.${I}.${W}${J}`;
      } else if (F) {
        Z = `>=${Y}.0.0${J} <${+Y + 1}.0.0-0`;
      } else if (V) {
        Z = `>=${Y}.${I}.0${J} <${Y}.${+I + 1}.0-0`;
      }
      _3("xRange return", Z);
      return Z;
    });
  };
  var ps4 = (A, B) => {
    _3("replaceStars", A, B);
    return A.trim().replace(aK[GV.STAR], "");
  };
  var is4 = (A, B) => {
    _3("replaceGTE0", A, B);
    return A.trim().replace(aK[B.includePrerelease ? GV.GTE0PRE : GV.GTE0], "");
  };
  var ns4 = A => (B, Q, Z, G, Y, I, W, J, X, F, V, K) => {
    if (YV(Z)) {
      Q = "";
    } else if (YV(G)) {
      Q = `>=${Z}.0.0${A ? "-0" : ""}`;
    } else if (YV(Y)) {
      Q = `>=${Z}.${G}.0${A ? "-0" : ""}`;
    } else if (I) {
      Q = `>=${Q}`;
    } else {
      Q = `>=${Q}${A ? "-0" : ""}`;
    }
    if (YV(X)) {
      J = "";
    } else if (YV(F)) {
      J = `<${+X + 1}.0.0-0`;
    } else if (YV(V)) {
      J = `<${X}.${+F + 1}.0-0`;
    } else if (K) {
      J = `<=${X}.${F}.${V}-${K}`;
    } else if (A) {
      J = `<${X}.${F}.${+V + 1}-0`;
    } else {
      J = `<=${J}`;
    }
    return `${Q} ${J}`.trim();
  };
  var as4 = (A, B, Q) => {
    for (let Z = 0; Z < A.length; Z++) {
      if (!A[Z].test(B)) {
        return false;
      }
    }
    if (B.prerelease.length && !Q.includePrerelease) {
      for (let Z = 0; Z < A.length; Z++) {
        _3(A[Z].semver);
        if (A[Z].semver === hY0.ANY) {
          continue;
        }
        if (A[Z].semver.prerelease.length > 0) {
          let G = A[Z].semver;
          if (G.major === B.major && G.minor === B.minor && G.patch === B.patch) {
            return true;
          }
        }
      }
      return false;
    }
    return true;
  };
}
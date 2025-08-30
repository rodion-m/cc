class FC {
  options;
  set;
  pattern;
  windowsPathsNoEscape;
  nonegate;
  negate;
  comment;
  empty;
  preserveMultipleSlashes;
  partial;
  globSet;
  globParts;
  nocase;
  isWindows;
  platform;
  windowsNoMagicRoot;
  regexp;
  constructor(A, B = {}) {
    VQ1(A);
    B = B || {};
    this.options = B;
    this.pattern = A;
    this.platform = B.platform || s5A;
    this.isWindows = this.platform === "win32";
    this.windowsPathsNoEscape = !!B.windowsPathsNoEscape || B.allowWindowsEscape === false;
    if (this.windowsPathsNoEscape) {
      this.pattern = this.pattern.replace(/\\/g, "/");
    }
    this.preserveMultipleSlashes = !!B.preserveMultipleSlashes;
    this.regexp = null;
    this.negate = false;
    this.nonegate = !!B.nonegate;
    this.comment = false;
    this.empty = false;
    this.partial = !!B.partial;
    this.nocase = !!this.options.nocase;
    this.windowsNoMagicRoot = B.windowsNoMagicRoot !== undefined ? B.windowsNoMagicRoot : !!this.isWindows && !!this.nocase;
    this.globSet = [];
    this.globParts = [];
    this.set = [];
    this.make();
  }
  hasMagic() {
    if (this.options.magicalBraces && this.set.length > 1) {
      return true;
    }
    for (let A of this.set) {
      for (let B of A) {
        if (typeof B !== "string") {
          return true;
        }
      }
    }
    return false;
  }
  debug(...A) {}
  make() {
    let A = this.pattern;
    let B = this.options;
    if (!B.nocomment && A.charAt(0) === "#") {
      this.comment = true;
      return;
    }
    if (!A) {
      this.empty = true;
      return;
    }
    this.parseNegate();
    this.globSet = [...new Set(this.braceExpand())];
    if (B.debug) {
      this.debug = (...G) => console.error(...G);
    }
    this.debug(this.pattern, this.globSet);
    let Q = this.globSet.map(G => this.slashSplit(G));
    this.globParts = this.preprocess(Q);
    this.debug(this.pattern, this.globParts);
    let Z = this.globParts.map((G, Y, I) => {
      if (this.isWindows && this.windowsNoMagicRoot) {
        let W = G[0] === "" && G[1] === "" && (G[2] === "?" || !p5A.test(G[2])) && !p5A.test(G[3]);
        let J = /^[a-z]:/i.test(G[0]);
        if (W) {
          return [...G.slice(0, 4), ...G.slice(4).map(X => this.parse(X))];
        } else if (J) {
          return [G[0], ...G.slice(1).map(X => this.parse(X))];
        }
      }
      return G.map(W => this.parse(W));
    });
    this.debug(this.pattern, Z);
    this.set = Z.filter(G => G.indexOf(false) === -1);
    if (this.isWindows) {
      for (let G = 0; G < this.set.length; G++) {
        let Y = this.set[G];
        if (Y[0] === "" && Y[1] === "" && this.globParts[G][2] === "?" && typeof Y[3] === "string" && /^[a-z]:$/i.test(Y[3])) {
          Y[2] = "?";
        }
      }
    }
    this.debug(this.pattern, this.set);
  }
  preprocess(A) {
    if (this.options.noglobstar) {
      for (let Q = 0; Q < A.length; Q++) {
        for (let Z = 0; Z < A[Q].length; Z++) {
          if (A[Q][Z] === "**") {
            A[Q][Z] = "*";
          }
        }
      }
    }
    let {
      optimizationLevel: B = 1
    } = this.options;
    if (B >= 2) {
      A = this.firstPhasePreProcess(A);
      A = this.secondPhasePreProcess(A);
    } else if (B >= 1) {
      A = this.levelOneOptimize(A);
    } else {
      A = this.adjascentGlobstarOptimize(A);
    }
    return A;
  }
  adjascentGlobstarOptimize(A) {
    return A.map(B => {
      let Q = -1;
      while ((Q = B.indexOf("**", Q + 1)) !== -1) {
        let Z = Q;
        while (B[Z + 1] === "**") {
          Z++;
        }
        if (Z !== Q) {
          B.splice(Q, Z - Q);
        }
      }
      return B;
    });
  }
  levelOneOptimize(A) {
    return A.map(B => {
      B = B.reduce((Q, Z) => {
        let G = Q[Q.length - 1];
        if (Z === "**" && G === "**") {
          return Q;
        }
        if (Z === "..") {
          if (G && G !== ".." && G !== "." && G !== "**") {
            Q.pop();
            return Q;
          }
        }
        Q.push(Z);
        return Q;
      }, []);
      if (B.length === 0) {
        return [""];
      } else {
        return B;
      }
    });
  }
  levelTwoFileOptimize(A) {
    if (!Array.isArray(A)) {
      A = this.slashSplit(A);
    }
    let B = false;
    do {
      B = false;
      if (!this.preserveMultipleSlashes) {
        for (let Z = 1; Z < A.length - 1; Z++) {
          let G = A[Z];
          if (Z === 1 && G === "" && A[0] === "") {
            continue;
          }
          if (G === "." || G === "") {
            B = true;
            A.splice(Z, 1);
            Z--;
          }
        }
        if (A[0] === "." && A.length === 2 && (A[1] === "." || A[1] === "")) {
          B = true;
          A.pop();
        }
      }
      let Q = 0;
      while ((Q = A.indexOf("..", Q + 1)) !== -1) {
        let Z = A[Q - 1];
        if (Z && Z !== "." && Z !== ".." && Z !== "**") {
          B = true;
          A.splice(Q - 1, 2);
          Q -= 2;
        }
      }
    } while (B);
    if (A.length === 0) {
      return [""];
    } else {
      return A;
    }
  }
  firstPhasePreProcess(A) {
    let B = false;
    do {
      B = false;
      for (let Q of A) {
        let Z = -1;
        while ((Z = Q.indexOf("**", Z + 1)) !== -1) {
          let Y = Z;
          while (Q[Y + 1] === "**") {
            Y++;
          }
          if (Y > Z) {
            Q.splice(Z + 1, Y - Z);
          }
          let I = Q[Z + 1];
          let W = Q[Z + 2];
          let J = Q[Z + 3];
          if (I !== "..") {
            continue;
          }
          if (!W || W === "." || W === ".." || !J || J === "." || J === "..") {
            continue;
          }
          B = true;
          Q.splice(Z, 1);
          let X = Q.slice(0);
          X[Z] = "**";
          A.push(X);
          Z--;
        }
        if (!this.preserveMultipleSlashes) {
          for (let Y = 1; Y < Q.length - 1; Y++) {
            let I = Q[Y];
            if (Y === 1 && I === "" && Q[0] === "") {
              continue;
            }
            if (I === "." || I === "") {
              B = true;
              Q.splice(Y, 1);
              Y--;
            }
          }
          if (Q[0] === "." && Q.length === 2 && (Q[1] === "." || Q[1] === "")) {
            B = true;
            Q.pop();
          }
        }
        let G = 0;
        while ((G = Q.indexOf("..", G + 1)) !== -1) {
          let Y = Q[G - 1];
          if (Y && Y !== "." && Y !== ".." && Y !== "**") {
            B = true;
            let W = G === 1 && Q[G + 1] === "**" ? ["."] : [];
            Q.splice(G - 1, 2, ...W);
            if (Q.length === 0) {
              Q.push("");
            }
            G -= 2;
          }
        }
      }
    } while (B);
    return A;
  }
  secondPhasePreProcess(A) {
    for (let B = 0; B < A.length - 1; B++) {
      for (let Q = B + 1; Q < A.length; Q++) {
        let Z = this.partsMatch(A[B], A[Q], !this.preserveMultipleSlashes);
        if (Z) {
          A[B] = [];
          A[Q] = Z;
          break;
        }
      }
    }
    return A.filter(B => B.length);
  }
  partsMatch(A, B, Q = false) {
    let Z = 0;
    let G = 0;
    let Y = [];
    let I = "";
    while (Z < A.length && G < B.length) {
      if (A[Z] === B[G]) {
        Y.push(I === "b" ? B[G] : A[Z]);
        Z++;
        G++;
      } else if (Q && A[Z] === "**" && B[G] === A[Z + 1]) {
        Y.push(A[Z]);
        Z++;
      } else if (Q && B[G] === "**" && A[Z] === B[G + 1]) {
        Y.push(B[G]);
        G++;
      } else if (A[Z] === "*" && B[G] && (this.options.dot || !B[G].startsWith(".")) && B[G] !== "**") {
        if (I === "b") {
          return false;
        }
        I = "a";
        Y.push(A[Z]);
        Z++;
        G++;
      } else if (B[G] === "*" && A[Z] && (this.options.dot || !A[Z].startsWith(".")) && A[Z] !== "**") {
        if (I === "a") {
          return false;
        }
        I = "b";
        Y.push(B[G]);
        Z++;
        G++;
      } else {
        return false;
      }
    }
    return A.length === B.length && Y;
  }
  parseNegate() {
    if (this.nonegate) {
      return;
    }
    let A = this.pattern;
    let B = false;
    let Q = 0;
    for (let Z = 0; Z < A.length && A.charAt(Z) === "!"; Z++) {
      B = !B;
      Q++;
    }
    if (Q) {
      this.pattern = A.slice(Q);
    }
    this.negate = B;
  }
  matchOne(A, B, Q = false) {
    let Z = this.options;
    if (this.isWindows) {
      let z = typeof A[0] === "string" && /^[a-z]:$/i.test(A[0]);
      let D = !z && A[0] === "" && A[1] === "" && A[2] === "?" && /^[a-z]:$/i.test(A[3]);
      let C = typeof B[0] === "string" && /^[a-z]:$/i.test(B[0]);
      let w = !C && B[0] === "" && B[1] === "" && B[2] === "?" && typeof B[3] === "string" && /^[a-z]:$/i.test(B[3]);
      let L = D ? 3 : z ? 0 : undefined;
      let N = w ? 3 : C ? 0 : undefined;
      if (typeof L === "number" && typeof N === "number") {
        let [T, M] = [A[L], B[N]];
        if (T.toLowerCase() === M.toLowerCase()) {
          B[N] = T;
          if (N > L) {
            B = B.slice(N);
          } else if (L > N) {
            A = A.slice(L);
          }
        }
      }
    }
    let {
      optimizationLevel: G = 1
    } = this.options;
    if (G >= 2) {
      A = this.levelTwoFileOptimize(A);
    }
    this.debug("matchOne", this, {
      file: A,
      pattern: B
    });
    this.debug("matchOne", A.length, B.length);
    for (var Y = 0, I = 0, W = A.length, J = B.length; Y < W && I < J; Y++, I++) {
      this.debug("matchOne loop");
      var X = B[I];
      var F = A[Y];
      this.debug(B, X, F);
      if (X === false) {
        return false;
      }
      if (X === OJ) {
        this.debug("GLOBSTAR", [B, X, F]);
        var V = Y;
        var K = I + 1;
        if (K === J) {
          this.debug("** at the end");
          for (; Y < W; Y++) {
            if (A[Y] === "." || A[Y] === ".." || !Z.dot && A[Y].charAt(0) === ".") {
              return false;
            }
          }
          return true;
        }
        while (V < W) {
          var H = A[V];
          this.debug(`
globstar while`, A, V, B, K, H);
          if (this.matchOne(A.slice(V), B.slice(K), Q)) {
            this.debug("globstar found match!", V, W, H);
            return true;
          } else {
            if (H === "." || H === ".." || !Z.dot && H.charAt(0) === ".") {
              this.debug("dot detected!", A, V, B, K);
              break;
            }
            this.debug("globstar swallow a segment, and continue");
            V++;
          }
        }
        if (Q) {
          this.debug(`
>>> no match, partial?`, A, V, B, K);
          if (V === W) {
            return true;
          }
        }
        return false;
      }
      let z;
      if (typeof X === "string") {
        z = F === X;
        this.debug("string match", X, F, z);
      } else {
        z = X.test(F);
        this.debug("pattern match", X, F, z);
      }
      if (!z) {
        return false;
      }
    }
    if (Y === W && I === J) {
      return true;
    } else if (Y === W) {
      return Q;
    } else if (I === J) {
      return Y === W - 1 && A[Y] === "";
    } else {
      throw new Error("wtf?");
    }
  }
  braceExpand() {
    return r5A(this.pattern, this.options);
  }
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
  slashSplit(A) {
    if (this.preserveMultipleSlashes) {
      return A.split("/");
    } else if (this.isWindows && /^\/\/[^\/]+/.test(A)) {
      return ["", ...A.split(/\/+/)];
    } else {
      return A.split(/\/+/);
    }
  }
  match(A, B = this.partial) {
    this.debug("match", A, this.pattern);
    if (this.comment) {
      return false;
    }
    if (this.empty) {
      return A === "";
    }
    if (A === "/" && B) {
      return true;
    }
    let Q = this.options;
    if (this.isWindows) {
      A = A.split("\\").join("/");
    }
    let Z = this.slashSplit(A);
    this.debug(this.pattern, "split", Z);
    let G = this.set;
    this.debug(this.pattern, "set", G);
    let Y = Z[Z.length - 1];
    if (!Y) {
      for (let I = Z.length - 2; !Y && I >= 0; I--) {
        Y = Z[I];
      }
    }
    for (let I = 0; I < G.length; I++) {
      let W = G[I];
      let J = Z;
      if (Q.matchBase && W.length === 1) {
        J = [Y];
      }
      if (this.matchOne(J, W, B)) {
        if (Q.flipNegate) {
          return true;
        }
        return !this.negate;
      }
    }
    if (Q.flipNegate) {
      return false;
    }
    return this.negate;
  }
  static defaults(A) {
    return mF.defaults(A).Minimatch;
  }
}
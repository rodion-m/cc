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
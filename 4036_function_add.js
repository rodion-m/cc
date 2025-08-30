add(A) {
    let B = new FC(A, this.mmopts);
    for (let Q = 0; Q < B.set.length; Q++) {
      let Z = B.set[Q];
      let G = B.globParts[Q];
      if (!Z || !G) {
        throw new Error("invalid pattern object");
      }
      while (Z[0] === "." && G[0] === ".") {
        Z.shift();
        G.shift();
      }
      let Y = new Ji(Z, G, 0, this.platform);
      let I = new FC(Y.globString(), this.mmopts);
      let W = G[G.length - 1] === "**";
      let J = Y.isAbsolute();
      if (J) {
        this.absolute.push(I);
      } else {
        this.relative.push(I);
      }
      if (W) {
        if (J) {
          this.absoluteChildren.push(I);
        } else {
          this.relativeChildren.push(I);
        }
      }
    }
  }
class MQ1 {
  relative;
  relativeChildren;
  absolute;
  absoluteChildren;
  platform;
  mmopts;
  constructor(A, {
    nobrace: B,
    nocase: Q,
    noext: Z,
    noglobstar: G,
    platform: Y = pQ9
  }) {
    this.relative = [];
    this.absolute = [];
    this.relativeChildren = [];
    this.absoluteChildren = [];
    this.platform = Y;
    this.mmopts = {
      dot: true,
      nobrace: B,
      nocase: Q,
      noext: Z,
      noglobstar: G,
      optimizationLevel: 2,
      platform: Y,
      nocomment: true,
      nonegate: true
    };
    for (let I of A) {
      this.add(I);
    }
  }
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
  ignored(A) {
    let B = A.fullpath();
    let Q = `${B}/`;
    let Z = A.relative() || ".";
    let G = `${Z}/`;
    for (let Y of this.relative) {
      if (Y.match(Z) || Y.match(G)) {
        return true;
      }
    }
    for (let Y of this.absolute) {
      if (Y.match(B) || Y.match(Q)) {
        return true;
      }
    }
    return false;
  }
  childrenIgnored(A) {
    let B = A.fullpath() + "/";
    let Q = (A.relative() || ".") + "/";
    for (let Z of this.relativeChildren) {
      if (Z.match(Q)) {
        return true;
      }
    }
    for (let Z of this.absoluteChildren) {
      if (Z.match(B)) {
        return true;
      }
    }
    return false;
  }
}
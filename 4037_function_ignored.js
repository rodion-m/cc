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
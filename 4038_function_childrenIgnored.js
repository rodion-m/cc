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
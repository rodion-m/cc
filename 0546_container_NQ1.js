class NQ1 extends as1 {
  sep = "\\";
  constructor(A = process.cwd(), B = {}) {
    let {
      nocase: Q = true
    } = B;
    super(A, is1, "\\", {
      ...B,
      nocase: Q
    });
    this.nocase = Q;
    for (let Z = this.cwd; Z; Z = Z.parent) {
      Z.nocase = this.nocase;
    }
  }
  parseRootPath(A) {
    return is1.parse(A).root.toUpperCase();
  }
  newRoot(A) {
    return new hH1(this.rootPath, HN, undefined, this.roots, this.nocase, this.childrenCache(), {
      fs: A
    });
  }
  isAbsolute(A) {
    return A.startsWith("/") || A.startsWith("\\") || /^[a-z]:(\/|\\)/i.test(A);
  }
}
class LQ1 extends as1 {
  sep = "/";
  constructor(A = process.cwd(), B = {}) {
    let {
      nocase: Q = false
    } = B;
    super(A, TQ9, "/", {
      ...B,
      nocase: Q
    });
    this.nocase = Q;
  }
  parseRootPath(A) {
    return "/";
  }
  newRoot(A) {
    return new gH1(this.rootPath, HN, undefined, this.roots, this.nocase, this.childrenCache(), {
      fs: A
    });
  }
  isAbsolute(A) {
    return A.startsWith("/");
  }
}
class gH1 extends cF {
  splitSep = "/";
  sep = "/";
  constructor(A, B = KC, Q, Z, G, Y, I) {
    super(A, B, Q, Z, G, Y, I);
  }
  getRootString(A) {
    if (A.startsWith("/")) {
      return "/";
    } else {
      return "";
    }
  }
  getRoot(A) {
    return this.root;
  }
  newChild(A, B = KC, Q = {}) {
    return new gH1(A, B, this.root, this.roots, this.nocase, this.childrenCache(), Q);
  }
}
class hH1 extends cF {
  sep = "\\";
  splitSep = mQ9;
  constructor(A, B = KC, Q, Z, G, Y, I) {
    super(A, B, Q, Z, G, Y, I);
  }
  newChild(A, B = KC, Q = {}) {
    return new hH1(A, B, this.root, this.roots, this.nocase, this.childrenCache(), Q);
  }
  getRootString(A) {
    return is1.parse(A).root;
  }
  getRoot(A) {
    A = uQ9(A.toUpperCase());
    if (A === this.root.name) {
      return this.root;
    }
    for (let [B, Q] of Object.entries(this.roots)) {
      if (this.sameRoot(A, B)) {
        return this.roots[A] = Q;
      }
    }
    return this.roots[A] = new NQ1(A, this).root;
  }
  sameRoot(A, B = this.root.name) {
    A = A.toUpperCase().replace(/\//g, "\\").replace(K8A, "$1\\");
    return A === B;
  }
}
constructor(A = process.cwd(), B, Q, {
    nocase: Z,
    childrenCacheSize: G = 16384,
    fs: Y = $Q1
  } = {}) {
    this.#Z = V8A(Y);
    if (A instanceof URL || A.startsWith("file://")) {
      A = PQ9(A);
    }
    let I = B.resolve(A);
    this.roots = Object.create(null);
    this.rootPath = this.parseRootPath(I);
    this.#A = new ns1();
    this.#B = new ns1();
    this.#Q = new E8A(G);
    let W = I.substring(this.rootPath.length).split(Q);
    if (W.length === 1 && !W[0]) {
      W.pop();
    }
    if (Z === undefined) {
      throw new TypeError("must provide nocase setting to PathScurryBase ctor");
    }
    this.nocase = Z;
    this.root = this.newRoot(this.#Z);
    this.roots[this.rootPath] = this.root;
    let J = this.root;
    let X = W.length - 1;
    let F = B.sep;
    let V = this.rootPath;
    let K = false;
    for (let H of W) {
      let z = X--;
      J = J.child(H, {
        relative: new Array(z).fill("..").join(F),
        relativePosix: new Array(z).fill("..").join("/"),
        fullpath: V += (K ? "" : F) + H
      });
      K = true;
    }
    this.cwd = J;
  }
class as1 {
  root;
  rootPath;
  roots;
  cwd;
  #A;
  #B;
  #Q;
  nocase;
  #Z;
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
  depth(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return A.depth();
  }
  childrenCache() {
    return this.#Q;
  }
  resolve(...A) {
    let B = "";
    for (let G = A.length - 1; G >= 0; G--) {
      let Y = A[G];
      if (!Y || Y === ".") {
        continue;
      }
      B = B ? `${Y}/${B}` : Y;
      if (this.isAbsolute(Y)) {
        break;
      }
    }
    let Q = this.#A.get(B);
    if (Q !== undefined) {
      return Q;
    }
    let Z = this.cwd.resolve(B).fullpath();
    this.#A.set(B, Z);
    return Z;
  }
  resolvePosix(...A) {
    let B = "";
    for (let G = A.length - 1; G >= 0; G--) {
      let Y = A[G];
      if (!Y || Y === ".") {
        continue;
      }
      B = B ? `${Y}/${B}` : Y;
      if (this.isAbsolute(Y)) {
        break;
      }
    }
    let Q = this.#B.get(B);
    if (Q !== undefined) {
      return Q;
    }
    let Z = this.cwd.resolve(B).fullpathPosix();
    this.#B.set(B, Z);
    return Z;
  }
  relative(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return A.relative();
  }
  relativePosix(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return A.relativePosix();
  }
  basename(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return A.name;
  }
  dirname(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return (A.parent || A).fullpath();
  }
  async readdir(A = this.cwd, B = {
    withFileTypes: true
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q
    } = B;
    if (!A.canReaddir()) {
      return [];
    } else {
      let Z = await A.readdir();
      if (Q) {
        return Z;
      } else {
        return Z.map(G => G.name);
      }
    }
  }
  readdirSync(A = this.cwd, B = {
    withFileTypes: true
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q = true
    } = B;
    if (!A.canReaddir()) {
      return [];
    } else if (Q) {
      return A.readdirSync();
    } else {
      return A.readdirSync().map(Z => Z.name);
    }
  }
  async lstat(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return A.lstat();
  }
  lstatSync(A = this.cwd) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    }
    return A.lstatSync();
  }
  async readlink(A = this.cwd, {
    withFileTypes: B
  } = {
    withFileTypes: false
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A.withFileTypes;
      A = this.cwd;
    }
    let Q = await A.readlink();
    if (B) {
      return Q;
    } else {
      return Q?.fullpath();
    }
  }
  readlinkSync(A = this.cwd, {
    withFileTypes: B
  } = {
    withFileTypes: false
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A.withFileTypes;
      A = this.cwd;
    }
    let Q = A.readlinkSync();
    if (B) {
      return Q;
    } else {
      return Q?.fullpath();
    }
  }
  async realpath(A = this.cwd, {
    withFileTypes: B
  } = {
    withFileTypes: false
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A.withFileTypes;
      A = this.cwd;
    }
    let Q = await A.realpath();
    if (B) {
      return Q;
    } else {
      return Q?.fullpath();
    }
  }
  realpathSync(A = this.cwd, {
    withFileTypes: B
  } = {
    withFileTypes: false
  }) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A.withFileTypes;
      A = this.cwd;
    }
    let Q = A.realpathSync();
    if (B) {
      return Q;
    } else {
      return Q?.fullpath();
    }
  }
  async walk(A = this.cwd, B = {}) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q = true,
      follow: Z = false,
      filter: G,
      walkFilter: Y
    } = B;
    let I = [];
    if (!G || G(A)) {
      I.push(Q ? A : A.fullpath());
    }
    let W = new Set();
    let J = (F, V) => {
      W.add(F);
      F.readdirCB((K, H) => {
        if (K) {
          return V(K);
        }
        let z = H.length;
        if (!z) {
          return V();
        }
        let D = () => {
          if (--z === 0) {
            V();
          }
        };
        for (let C of H) {
          if (!G || G(C)) {
            I.push(Q ? C : C.fullpath());
          }
          if (Z && C.isSymbolicLink()) {
            C.realpath().then(w => w?.isUnknown() ? w.lstat() : w).then(w => w?.shouldWalk(W, Y) ? J(w, D) : D());
          } else if (C.shouldWalk(W, Y)) {
            J(C, D);
          } else {
            D();
          }
        }
      }, true);
    };
    let X = A;
    return new Promise((F, V) => {
      J(X, K => {
        if (K) {
          return V(K);
        }
        F(I);
      });
    });
  }
  walkSync(A = this.cwd, B = {}) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q = true,
      follow: Z = false,
      filter: G,
      walkFilter: Y
    } = B;
    let I = [];
    if (!G || G(A)) {
      I.push(Q ? A : A.fullpath());
    }
    let W = new Set([A]);
    for (let J of W) {
      let X = J.readdirSync();
      for (let F of X) {
        if (!G || G(F)) {
          I.push(Q ? F : F.fullpath());
        }
        let V = F;
        if (F.isSymbolicLink()) {
          if (!Z || !(V = F.realpathSync())) {
            continue;
          }
          if (V.isUnknown()) {
            V.lstatSync();
          }
        }
        if (V.shouldWalk(W, Y)) {
          W.add(V);
        }
      }
    }
    return I;
  }
  [Symbol.asyncIterator]() {
    return this.iterate();
  }
  iterate(A = this.cwd, B = {}) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    return this.stream(A, B)[Symbol.asyncIterator]();
  }
  [Symbol.iterator]() {
    return this.iterateSync();
  }
  *iterateSync(A = this.cwd, B = {}) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q = true,
      follow: Z = false,
      filter: G,
      walkFilter: Y
    } = B;
    if (!G || G(A)) {
      yield Q ? A : A.fullpath();
    }
    let I = new Set([A]);
    for (let W of I) {
      let J = W.readdirSync();
      for (let X of J) {
        if (!G || G(X)) {
          yield Q ? X : X.fullpath();
        }
        let F = X;
        if (X.isSymbolicLink()) {
          if (!Z || !(F = X.realpathSync())) {
            continue;
          }
          if (F.isUnknown()) {
            F.lstatSync();
          }
        }
        if (F.shouldWalk(I, Y)) {
          I.add(F);
        }
      }
    }
  }
  stream(A = this.cwd, B = {}) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q = true,
      follow: Z = false,
      filter: G,
      walkFilter: Y
    } = B;
    let I = new rf({
      objectMode: true
    });
    if (!G || G(A)) {
      I.write(Q ? A : A.fullpath());
    }
    let W = new Set();
    let J = [A];
    let X = 0;
    let F = () => {
      let V = false;
      while (!V) {
        let K = J.shift();
        if (!K) {
          if (X === 0) {
            I.end();
          }
          return;
        }
        X++;
        W.add(K);
        let H = (D, C, w = false) => {
          if (D) {
            return I.emit("error", D);
          }
          if (Z && !w) {
            let L = [];
            for (let N of C) {
              if (N.isSymbolicLink()) {
                L.push(N.realpath().then(T => T?.isUnknown() ? T.lstat() : T));
              }
            }
            if (L.length) {
              Promise.all(L).then(() => H(null, C, true));
              return;
            }
          }
          for (let L of C) {
            if (L && (!G || G(L))) {
              if (!I.write(Q ? L : L.fullpath())) {
                V = true;
              }
            }
          }
          X--;
          for (let L of C) {
            let N = L.realpathCached() || L;
            if (N.shouldWalk(W, Y)) {
              J.push(N);
            }
          }
          if (V && !I.flowing) {
            I.once("drain", F);
          } else if (!z) {
            F();
          }
        };
        let z = true;
        K.readdirCB(H, true);
        z = false;
      }
    };
    F();
    return I;
  }
  streamSync(A = this.cwd, B = {}) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q = true,
      follow: Z = false,
      filter: G,
      walkFilter: Y
    } = B;
    let I = new rf({
      objectMode: true
    });
    let W = new Set();
    if (!G || G(A)) {
      I.write(Q ? A : A.fullpath());
    }
    let J = [A];
    let X = 0;
    let F = () => {
      let V = false;
      while (!V) {
        let K = J.shift();
        if (!K) {
          if (X === 0) {
            I.end();
          }
          return;
        }
        X++;
        W.add(K);
        let H = K.readdirSync();
        for (let z of H) {
          if (!G || G(z)) {
            if (!I.write(Q ? z : z.fullpath())) {
              V = true;
            }
          }
        }
        X--;
        for (let z of H) {
          let D = z;
          if (z.isSymbolicLink()) {
            if (!Z || !(D = z.realpathSync())) {
              continue;
            }
            if (D.isUnknown()) {
              D.lstatSync();
            }
          }
          if (D.shouldWalk(W, Y)) {
            J.push(D);
          }
        }
      }
      if (V && !I.flowing) {
        I.once("drain", F);
      }
    };
    F();
    return I;
  }
  chdir(A = this.cwd) {
    let B = this.cwd;
    this.cwd = typeof A === "string" ? this.cwd.resolve(A) : A;
    this.cwd[$8A](B);
  }
}
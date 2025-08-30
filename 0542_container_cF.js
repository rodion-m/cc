class cF {
  name;
  root;
  roots;
  parent;
  nocase;
  isCWD = false;
  #A;
  #B;
  get dev() {
    return this.#B;
  }
  #Q;
  get mode() {
    return this.#Q;
  }
  #Z;
  get nlink() {
    return this.#Z;
  }
  #G;
  get uid() {
    return this.#G;
  }
  #J;
  get gid() {
    return this.#J;
  }
  #Y;
  get rdev() {
    return this.#Y;
  }
  #F;
  get blksize() {
    return this.#F;
  }
  #X;
  get ino() {
    return this.#X;
  }
  #V;
  get size() {
    return this.#V;
  }
  #W;
  get blocks() {
    return this.#W;
  }
  #U;
  get atimeMs() {
    return this.#U;
  }
  #E;
  get mtimeMs() {
    return this.#E;
  }
  #z;
  get ctimeMs() {
    return this.#z;
  }
  #H;
  get birthtimeMs() {
    return this.#H;
  }
  #L;
  get atime() {
    return this.#L;
  }
  #C;
  get mtime() {
    return this.#C;
  }
  #M;
  get ctime() {
    return this.#M;
  }
  #O;
  get birthtime() {
    return this.#O;
  }
  #w;
  #q;
  #N;
  #D;
  #S;
  #R;
  #I;
  #k;
  #$;
  #j;
  get parentPath() {
    return (this.parent || this).fullpath();
  }
  get path() {
    return this.parentPath;
  }
  constructor(A, B = KC, Q, Z, G, Y, I) {
    this.name = A;
    this.#w = G ? bH1(A) : qQ1(A);
    this.#I = B & dQ9;
    this.nocase = G;
    this.roots = Z;
    this.root = Q || this;
    this.#k = Y;
    this.#N = I.fullpath;
    this.#S = I.relative;
    this.#R = I.relativePosix;
    this.parent = I.parent;
    if (this.parent) {
      this.#A = this.parent.#A;
    } else {
      this.#A = V8A(I.fs);
    }
  }
  depth() {
    if (this.#q !== undefined) {
      return this.#q;
    }
    if (!this.parent) {
      return this.#q = 0;
    }
    return this.#q = this.parent.depth() + 1;
  }
  childrenCache() {
    return this.#k;
  }
  resolve(A) {
    if (!A) {
      return this;
    }
    let B = this.getRootString(A);
    let Z = A.substring(B.length).split(this.splitSep);
    if (B) {
      return this.getRoot(B).#_(Z);
    } else {
      return this.#_(Z);
    }
  }
  #_(A) {
    let B = this;
    for (let Q of A) {
      B = B.child(Q);
    }
    return B;
  }
  children() {
    let A = this.#k.get(this);
    if (A) {
      return A;
    }
    let B = Object.assign([], {
      provisional: 0
    });
    this.#k.set(this, B);
    this.#I &= ~ls1;
    return B;
  }
  child(A, B) {
    if (A === "" || A === ".") {
      return this;
    }
    if (A === "..") {
      return this.parent || this;
    }
    let Q = this.children();
    let Z = this.nocase ? bH1(A) : qQ1(A);
    for (let W of Q) {
      if (W.#w === Z) {
        return W;
      }
    }
    let G = this.parent ? this.sep : "";
    let Y = this.#N ? this.#N + G + A : undefined;
    let I = this.newChild(A, KC, {
      ...B,
      parent: this,
      fullpath: Y
    });
    if (!this.canReaddir()) {
      I.#I |= U$;
    }
    Q.push(I);
    return I;
  }
  relative() {
    if (this.isCWD) {
      return "";
    }
    if (this.#S !== undefined) {
      return this.#S;
    }
    let A = this.name;
    let B = this.parent;
    if (!B) {
      return this.#S = this.name;
    }
    let Q = B.relative();
    return Q + (!Q || !B.parent ? "" : this.sep) + A;
  }
  relativePosix() {
    if (this.sep === "/") {
      return this.relative();
    }
    if (this.isCWD) {
      return "";
    }
    if (this.#R !== undefined) {
      return this.#R;
    }
    let A = this.name;
    let B = this.parent;
    if (!B) {
      return this.#R = this.fullpathPosix();
    }
    let Q = B.relativePosix();
    return Q + (!Q || !B.parent ? "" : "/") + A;
  }
  fullpath() {
    if (this.#N !== undefined) {
      return this.#N;
    }
    let A = this.name;
    let B = this.parent;
    if (!B) {
      return this.#N = this.name;
    }
    let Z = B.fullpath() + (!B.parent ? "" : this.sep) + A;
    return this.#N = Z;
  }
  fullpathPosix() {
    if (this.#D !== undefined) {
      return this.#D;
    }
    if (this.sep === "/") {
      return this.#D = this.fullpath();
    }
    if (!this.parent) {
      let Z = this.fullpath().replace(/\\/g, "/");
      if (/^[a-z]:\//i.test(Z)) {
        return this.#D = `//?/${Z}`;
      } else {
        return this.#D = Z;
      }
    }
    let A = this.parent;
    let B = A.fullpathPosix();
    let Q = B + (!B || !A.parent ? "" : "/") + this.name;
    return this.#D = Q;
  }
  isUnknown() {
    return (this.#I & VC) === KC;
  }
  isType(A) {
    return this[`is${A}`]();
  }
  getType() {
    if (this.isUnknown()) {
      return "Unknown";
    } else if (this.isDirectory()) {
      return "Directory";
    } else if (this.isFile()) {
      return "File";
    } else if (this.isSymbolicLink()) {
      return "SymbolicLink";
    } else if (this.isFIFO()) {
      return "FIFO";
    } else if (this.isCharacterDevice()) {
      return "CharacterDevice";
    } else if (this.isBlockDevice()) {
      return "BlockDevice";
    } else if (this.isSocket()) {
      return "Socket";
    } else {
      return "Unknown";
    }
  }
  isFile() {
    return (this.#I & VC) === C8A;
  }
  isDirectory() {
    return (this.#I & VC) === HN;
  }
  isCharacterDevice() {
    return (this.#I & VC) === z8A;
  }
  isBlockDevice() {
    return (this.#I & VC) === D8A;
  }
  isFIFO() {
    return (this.#I & VC) === H8A;
  }
  isSocket() {
    return (this.#I & VC) === U8A;
  }
  isSymbolicLink() {
    return (this.#I & of) === of;
  }
  lstatCached() {
    if (this.#I & W8A) {
      return this;
    } else {
      return undefined;
    }
  }
  readlinkCached() {
    return this.#$;
  }
  realpathCached() {
    return this.#j;
  }
  readdirCached() {
    let A = this.children();
    return A.slice(0, A.provisional);
  }
  canReadlink() {
    if (this.#$) {
      return true;
    }
    if (!this.parent) {
      return false;
    }
    let A = this.#I & VC;
    return (A === KC || A === of) && !(this.#I & vH1) && !(this.#I & U$);
  }
  calledReaddir() {
    return !!(this.#I & ls1);
  }
  isENOENT() {
    return !!(this.#I & U$);
  }
  isNamed(A) {
    if (!this.nocase) {
      return this.#w === qQ1(A);
    } else {
      return this.#w === bH1(A);
    }
  }
  async readlink() {
    let A = this.#$;
    if (A) {
      return A;
    }
    if (!this.canReadlink()) {
      return;
    }
    if (!this.parent) {
      return;
    }
    try {
      let B = await this.#A.promises.readlink(this.fullpath());
      let Q = (await this.parent.realpath())?.resolve(B);
      if (Q) {
        return this.#$ = Q;
      }
    } catch (B) {
      this.#K(B.code);
      return;
    }
  }
  readlinkSync() {
    let A = this.#$;
    if (A) {
      return A;
    }
    if (!this.canReadlink()) {
      return;
    }
    if (!this.parent) {
      return;
    }
    try {
      let B = this.#A.readlinkSync(this.fullpath());
      let Q = this.parent.realpathSync()?.resolve(B);
      if (Q) {
        return this.#$ = Q;
      }
    } catch (B) {
      this.#K(B.code);
      return;
    }
  }
  #x(A) {
    this.#I |= ls1;
    for (let B = A.provisional; B < A.length; B++) {
      let Q = A[B];
      if (Q) {
        Q.#v();
      }
    }
  }
  #v() {
    if (this.#I & U$) {
      return;
    }
    this.#I = (this.#I | U$) & EQ1;
    this.#T();
  }
  #T() {
    let A = this.children();
    A.provisional = 0;
    for (let B of A) {
      B.#v();
    }
  }
  #P() {
    this.#I |= fH1;
    this.#b();
  }
  #b() {
    if (this.#I & wQ1) {
      return;
    }
    let A = this.#I;
    if ((A & VC) === HN) {
      A &= EQ1;
    }
    this.#I = A | wQ1;
    this.#T();
  }
  #f(A = "") {
    if (A === "ENOTDIR" || A === "EPERM") {
      this.#b();
    } else if (A === "ENOENT") {
      this.#v();
    } else {
      this.children().provisional = 0;
    }
  }
  #h(A = "") {
    if (A === "ENOTDIR") {
      this.parent.#b();
    } else if (A === "ENOENT") {
      this.#v();
    }
  }
  #K(A = "") {
    let B = this.#I;
    B |= vH1;
    if (A === "ENOENT") {
      B |= U$;
    }
    if (A === "EINVAL" || A === "UNKNOWN") {
      B &= EQ1;
    }
    this.#I = B;
    if (A === "ENOTDIR" && this.parent) {
      this.parent.#b();
    }
  }
  #g(A, B) {
    return this.#y(A, B) || this.#u(A, B);
  }
  #u(A, B) {
    let Q = ps1(A);
    let Z = this.newChild(A.name, Q, {
      parent: this
    });
    let G = Z.#I & VC;
    if (G !== HN && G !== of && G !== KC) {
      Z.#I |= wQ1;
    }
    B.unshift(Z);
    B.provisional++;
    return Z;
  }
  #y(A, B) {
    for (let Q = B.provisional; Q < B.length; Q++) {
      let Z = B[Q];
      if ((this.nocase ? bH1(A.name) : qQ1(A.name)) !== Z.#w) {
        continue;
      }
      return this.#m(A, Z, Q, B);
    }
  }
  #m(A, B, Q, Z) {
    let G = B.name;
    B.#I = B.#I & EQ1 | ps1(A);
    if (G !== A.name) {
      B.name = A.name;
    }
    if (Q !== Z.provisional) {
      if (Q === Z.length - 1) {
        Z.pop();
      } else {
        Z.splice(Q, 1);
      }
      Z.unshift(B);
    }
    Z.provisional++;
    return B;
  }
  async lstat() {
    if ((this.#I & U$) === 0) {
      try {
        this.#p(await this.#A.promises.lstat(this.fullpath()));
        return this;
      } catch (A) {
        this.#h(A.code);
      }
    }
  }
  lstatSync() {
    if ((this.#I & U$) === 0) {
      try {
        this.#p(this.#A.lstatSync(this.fullpath()));
        return this;
      } catch (A) {
        this.#h(A.code);
      }
    }
  }
  #p(A) {
    let {
      atime: B,
      atimeMs: Q,
      birthtime: Z,
      birthtimeMs: G,
      blksize: Y,
      blocks: I,
      ctime: W,
      ctimeMs: J,
      dev: X,
      gid: F,
      ino: V,
      mode: K,
      mtime: H,
      mtimeMs: z,
      nlink: D,
      rdev: C,
      size: w,
      uid: L
    } = A;
    this.#L = B;
    this.#U = Q;
    this.#O = Z;
    this.#H = G;
    this.#F = Y;
    this.#W = I;
    this.#M = W;
    this.#z = J;
    this.#B = X;
    this.#J = F;
    this.#X = V;
    this.#Q = K;
    this.#C = H;
    this.#E = z;
    this.#Z = D;
    this.#Y = C;
    this.#V = w;
    this.#G = L;
    let N = ps1(A);
    this.#I = this.#I & EQ1 | N | W8A;
    if (N !== KC && N !== HN && N !== of) {
      this.#I |= wQ1;
    }
  }
  #c = [];
  #l = false;
  #i(A) {
    this.#l = false;
    let B = this.#c.slice();
    this.#c.length = 0;
    B.forEach(Q => Q(null, A));
  }
  readdirCB(A, B = false) {
    if (!this.canReaddir()) {
      if (B) {
        A(null, []);
      } else {
        queueMicrotask(() => A(null, []));
      }
      return;
    }
    let Q = this.children();
    if (this.calledReaddir()) {
      let G = Q.slice(0, Q.provisional);
      if (B) {
        A(null, G);
      } else {
        queueMicrotask(() => A(null, G));
      }
      return;
    }
    this.#c.push(A);
    if (this.#l) {
      return;
    }
    this.#l = true;
    let Z = this.fullpath();
    this.#A.readdir(Z, {
      withFileTypes: true
    }, (G, Y) => {
      if (G) {
        this.#f(G.code);
        Q.provisional = 0;
      } else {
        for (let I of Y) {
          this.#g(I, Q);
        }
        this.#x(Q);
      }
      this.#i(Q.slice(0, Q.provisional));
      return;
    });
  }
  #d;
  async readdir() {
    if (!this.canReaddir()) {
      return [];
    }
    let A = this.children();
    if (this.calledReaddir()) {
      return A.slice(0, A.provisional);
    }
    let B = this.fullpath();
    if (this.#d) {
      await this.#d;
    } else {
      let Q = () => {};
      this.#d = new Promise(Z => Q = Z);
      try {
        for (let Z of await this.#A.promises.readdir(B, {
          withFileTypes: true
        })) {
          this.#g(Z, A);
        }
        this.#x(A);
      } catch (Z) {
        this.#f(Z.code);
        A.provisional = 0;
      }
      this.#d = undefined;
      Q();
    }
    return A.slice(0, A.provisional);
  }
  readdirSync() {
    if (!this.canReaddir()) {
      return [];
    }
    let A = this.children();
    if (this.calledReaddir()) {
      return A.slice(0, A.provisional);
    }
    let B = this.fullpath();
    try {
      for (let Q of this.#A.readdirSync(B, {
        withFileTypes: true
      })) {
        this.#g(Q, A);
      }
      this.#x(A);
    } catch (Q) {
      this.#f(Q.code);
      A.provisional = 0;
    }
    return A.slice(0, A.provisional);
  }
  canReaddir() {
    if (this.#I & J8A) {
      return false;
    }
    let A = VC & this.#I;
    if (A !== KC && A !== HN && A !== of) {
      return false;
    }
    return true;
  }
  shouldWalk(A, B) {
    return (this.#I & HN) === HN && !(this.#I & J8A) && !A.has(this) && (!B || B(this));
  }
  async realpath() {
    if (this.#j) {
      return this.#j;
    }
    if ((fH1 | vH1 | U$) & this.#I) {
      return;
    }
    try {
      let A = await this.#A.promises.realpath(this.fullpath());
      return this.#j = this.resolve(A);
    } catch (A) {
      this.#P();
    }
  }
  realpathSync() {
    if (this.#j) {
      return this.#j;
    }
    if ((fH1 | vH1 | U$) & this.#I) {
      return;
    }
    try {
      let A = this.#A.realpathSync(this.fullpath());
      return this.#j = this.resolve(A);
    } catch (A) {
      this.#P();
    }
  }
  [$8A](A) {
    if (A === this) {
      return;
    }
    A.isCWD = false;
    this.isCWD = true;
    let B = new Set([]);
    let Q = [];
    let Z = this;
    while (Z && Z.parent) {
      B.add(Z);
      Z.#S = Q.join(this.sep);
      Z.#R = Q.join("/");
      Z = Z.parent;
      Q.push("..");
    }
    Z = A;
    while (Z && Z.parent && !B.has(Z)) {
      Z.#S = undefined;
      Z.#R = undefined;
      Z = Z.parent;
    }
  }
}
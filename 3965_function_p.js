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
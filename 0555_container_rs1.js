class rs1 {
  path;
  patterns;
  opts;
  seen = new Set();
  paused = false;
  aborted = false;
  #A = [];
  #B;
  #Q;
  signal;
  maxDepth;
  includeChildMatches;
  constructor(A, B, Q) {
    this.patterns = A;
    this.path = B;
    this.opts = Q;
    this.#Q = !Q.posix && Q.platform === "win32" ? "\\" : "/";
    this.includeChildMatches = Q.includeChildMatches !== false;
    if (Q.ignore || !this.includeChildMatches) {
      this.#B = iQ9(Q.ignore ?? [], Q);
      if (!this.includeChildMatches && typeof this.#B.add !== "function") {
        throw new Error("cannot ignore child matches, ignore lacks add() method.");
      }
    }
    this.maxDepth = Q.maxDepth || Infinity;
    if (Q.signal) {
      this.signal = Q.signal;
      this.signal.addEventListener("abort", () => {
        this.#A.length = 0;
      });
    }
  }
  #Z(A) {
    return this.seen.has(A) || !!this.#B?.ignored?.(A);
  }
  #G(A) {
    return !!this.#B?.childrenIgnored?.(A);
  }
  pause() {
    this.paused = true;
  }
  resume() {
    if (this.signal?.aborted) {
      return;
    }
    this.paused = false;
    let A = undefined;
    while (!this.paused && (A = this.#A.shift())) {
      A();
    }
  }
  onResume(A) {
    if (this.signal?.aborted) {
      return;
    }
    if (!this.paused) {
      A();
    } else {
      this.#A.push(A);
    }
  }
  async matchCheck(A, B) {
    if (B && this.opts.nodir) {
      return;
    }
    let Q;
    if (this.opts.realpath) {
      Q = A.realpathCached() || (await A.realpath());
      if (!Q) {
        return;
      }
      A = Q;
    }
    let G = A.isUnknown() || this.opts.stat ? await A.lstat() : A;
    if (this.opts.follow && this.opts.nodir && G?.isSymbolicLink()) {
      let Y = await G.realpath();
      if (Y && (Y.isUnknown() || this.opts.stat)) {
        await Y.lstat();
      }
    }
    return this.matchCheckTest(G, B);
  }
  matchCheckTest(A, B) {
    if (A && (this.maxDepth === Infinity || A.depth() <= this.maxDepth) && (!B || A.canReaddir()) && (!this.opts.nodir || !A.isDirectory()) && (!this.opts.nodir || !this.opts.follow || !A.isSymbolicLink() || !A.realpathCached()?.isDirectory()) && !this.#Z(A)) {
      return A;
    } else {
      return undefined;
    }
  }
  matchCheckSync(A, B) {
    if (B && this.opts.nodir) {
      return;
    }
    let Q;
    if (this.opts.realpath) {
      Q = A.realpathCached() || A.realpathSync();
      if (!Q) {
        return;
      }
      A = Q;
    }
    let G = A.isUnknown() || this.opts.stat ? A.lstatSync() : A;
    if (this.opts.follow && this.opts.nodir && G?.isSymbolicLink()) {
      let Y = G.realpathSync();
      if (Y && (Y?.isUnknown() || this.opts.stat)) {
        Y.lstatSync();
      }
    }
    return this.matchCheckTest(G, B);
  }
  matchFinish(A, B) {
    if (this.#Z(A)) {
      return;
    }
    if (!this.includeChildMatches && this.#B?.add) {
      let G = `${A.relativePosix()}/**`;
      this.#B.add(G);
    }
    let Q = this.opts.absolute === undefined ? B : this.opts.absolute;
    this.seen.add(A);
    let Z = this.opts.mark && A.isDirectory() ? this.#Q : "";
    if (this.opts.withFileTypes) {
      this.matchEmit(A);
    } else if (Q) {
      let G = this.opts.posix ? A.fullpathPosix() : A.fullpath();
      this.matchEmit(G + Z);
    } else {
      let G = this.opts.posix ? A.relativePosix() : A.relative();
      let Y = this.opts.dotRelative && !G.startsWith(".." + this.#Q) ? "." + this.#Q : "";
      this.matchEmit(!G ? "." + Z : Y + G + Z);
    }
  }
  async match(A, B, Q) {
    let Z = await this.matchCheck(A, Q);
    if (Z) {
      this.matchFinish(Z, B);
    }
  }
  matchSync(A, B, Q) {
    let Z = this.matchCheckSync(A, Q);
    if (Z) {
      this.matchFinish(Z, B);
    }
  }
  walkCB(A, B, Q) {
    if (this.signal?.aborted) {
      Q();
    }
    this.walkCB2(A, B, new OQ1(this.opts), Q);
  }
  walkCB2(A, B, Q, Z) {
    if (this.#G(A)) {
      return Z();
    }
    if (this.signal?.aborted) {
      Z();
    }
    if (this.paused) {
      this.onResume(() => this.walkCB2(A, B, Q, Z));
      return;
    }
    Q.processPatterns(A, B);
    let G = 1;
    let Y = () => {
      if (--G === 0) {
        Z();
      }
    };
    for (let [I, W, J] of Q.matches.entries()) {
      if (this.#Z(I)) {
        continue;
      }
      G++;
      this.match(I, W, J).then(() => Y());
    }
    for (let I of Q.subwalkTargets()) {
      if (this.maxDepth !== Infinity && I.depth() >= this.maxDepth) {
        continue;
      }
      G++;
      let W = I.readdirCached();
      if (I.calledReaddir()) {
        this.walkCB3(I, W, Q, Y);
      } else {
        I.readdirCB((J, X) => this.walkCB3(I, X, Q, Y), true);
      }
    }
    Y();
  }
  walkCB3(A, B, Q, Z) {
    Q = Q.filterEntries(A, B);
    let G = 1;
    let Y = () => {
      if (--G === 0) {
        Z();
      }
    };
    for (let [I, W, J] of Q.matches.entries()) {
      if (this.#Z(I)) {
        continue;
      }
      G++;
      this.match(I, W, J).then(() => Y());
    }
    for (let [I, W] of Q.subwalks.entries()) {
      G++;
      this.walkCB2(I, W, Q.child(), Y);
    }
    Y();
  }
  walkCBSync(A, B, Q) {
    if (this.signal?.aborted) {
      Q();
    }
    this.walkCB2Sync(A, B, new OQ1(this.opts), Q);
  }
  walkCB2Sync(A, B, Q, Z) {
    if (this.#G(A)) {
      return Z();
    }
    if (this.signal?.aborted) {
      Z();
    }
    if (this.paused) {
      this.onResume(() => this.walkCB2Sync(A, B, Q, Z));
      return;
    }
    Q.processPatterns(A, B);
    let G = 1;
    let Y = () => {
      if (--G === 0) {
        Z();
      }
    };
    for (let [I, W, J] of Q.matches.entries()) {
      if (this.#Z(I)) {
        continue;
      }
      this.matchSync(I, W, J);
    }
    for (let I of Q.subwalkTargets()) {
      if (this.maxDepth !== Infinity && I.depth() >= this.maxDepth) {
        continue;
      }
      G++;
      let W = I.readdirSync();
      this.walkCB3Sync(I, W, Q, Y);
    }
    Y();
  }
  walkCB3Sync(A, B, Q, Z) {
    Q = Q.filterEntries(A, B);
    let G = 1;
    let Y = () => {
      if (--G === 0) {
        Z();
      }
    };
    for (let [I, W, J] of Q.matches.entries()) {
      if (this.#Z(I)) {
        continue;
      }
      this.matchSync(I, W, J);
    }
    for (let [I, W] of Q.subwalks.entries()) {
      G++;
      this.walkCB2Sync(I, W, Q.child(), Y);
    }
    Y();
  }
}
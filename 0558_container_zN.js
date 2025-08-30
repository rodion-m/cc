class zN {
  absolute;
  cwd;
  root;
  dot;
  dotRelative;
  follow;
  ignore;
  magicalBraces;
  mark;
  matchBase;
  maxDepth;
  nobrace;
  nocase;
  nodir;
  noext;
  noglobstar;
  pattern;
  platform;
  realpath;
  scurry;
  stat;
  signal;
  windowsPathsNoEscape;
  withFileTypes;
  includeChildMatches;
  opts;
  patterns;
  constructor(A, B) {
    if (!B) {
      throw new TypeError("glob options required");
    }
    this.withFileTypes = !!B.withFileTypes;
    this.signal = B.signal;
    this.follow = !!B.follow;
    this.dot = !!B.dot;
    this.dotRelative = !!B.dotRelative;
    this.nodir = !!B.nodir;
    this.mark = !!B.mark;
    if (!B.cwd) {
      this.cwd = "";
    } else if (B.cwd instanceof URL || B.cwd.startsWith("file://")) {
      B.cwd = nQ9(B.cwd);
    }
    this.cwd = B.cwd || "";
    this.root = B.root;
    this.magicalBraces = !!B.magicalBraces;
    this.nobrace = !!B.nobrace;
    this.noext = !!B.noext;
    this.realpath = !!B.realpath;
    this.absolute = B.absolute;
    this.includeChildMatches = B.includeChildMatches !== false;
    this.noglobstar = !!B.noglobstar;
    this.matchBase = !!B.matchBase;
    this.maxDepth = typeof B.maxDepth === "number" ? B.maxDepth : Infinity;
    this.stat = !!B.stat;
    this.ignore = B.ignore;
    if (this.withFileTypes && this.absolute !== undefined) {
      throw new Error("cannot set absolute and withFileTypes:true");
    }
    if (typeof A === "string") {
      A = [A];
    }
    this.windowsPathsNoEscape = !!B.windowsPathsNoEscape || B.allowWindowsEscape === false;
    if (this.windowsPathsNoEscape) {
      A = A.map(W => W.replace(/\\/g, "/"));
    }
    if (this.matchBase) {
      if (B.noglobstar) {
        throw new TypeError("base matching requires globstar");
      }
      A = A.map(W => W.includes("/") ? W : `./**/${W}`);
    }
    this.pattern = A;
    this.platform = B.platform || aQ9;
    this.opts = {
      ...B,
      platform: this.platform
    };
    if (B.scurry) {
      this.scurry = B.scurry;
      if (B.nocase !== undefined && B.nocase !== B.scurry.nocase) {
        throw new Error("nocase option contradicts provided scurry option");
      }
    } else {
      let W = B.platform === "win32" ? NQ1 : B.platform === "darwin" ? uH1 : B.platform ? LQ1 : w8A;
      this.scurry = new W(this.cwd, {
        nocase: B.nocase,
        fs: B.fs
      });
    }
    this.nocase = this.scurry.nocase;
    let Q = this.platform === "darwin" || this.platform === "win32";
    let Z = {
      ...B,
      dot: this.dot,
      matchBase: this.matchBase,
      nobrace: this.nobrace,
      nocase: this.nocase,
      nocaseMagicOnly: Q,
      nocomment: true,
      noext: this.noext,
      nonegate: true,
      optimizationLevel: 2,
      platform: this.platform,
      windowsPathsNoEscape: this.windowsPathsNoEscape,
      debug: !!this.opts.debug
    };
    let G = this.pattern.map(W => new FC(W, Z));
    let [Y, I] = G.reduce((W, J) => {
      W[0].push(...J.set);
      W[1].push(...J.globParts);
      return W;
    }, [[], []]);
    this.patterns = Y.map((W, J) => {
      let X = I[J];
      if (!X) {
        throw new Error("invalid pattern object");
      }
      return new Ji(W, X, 0, this.platform);
    });
  }
  async walk() {
    return [...(await new mH1(this.patterns, this.scurry.cwd, {
      ...this.opts,
      maxDepth: this.maxDepth !== Infinity ? this.maxDepth + this.scurry.cwd.depth() : Infinity,
      platform: this.platform,
      nocase: this.nocase,
      includeChildMatches: this.includeChildMatches
    }).walk())];
  }
  walkSync() {
    return [...new mH1(this.patterns, this.scurry.cwd, {
      ...this.opts,
      maxDepth: this.maxDepth !== Infinity ? this.maxDepth + this.scurry.cwd.depth() : Infinity,
      platform: this.platform,
      nocase: this.nocase,
      includeChildMatches: this.includeChildMatches
    }).walkSync()];
  }
  stream() {
    return new dH1(this.patterns, this.scurry.cwd, {
      ...this.opts,
      maxDepth: this.maxDepth !== Infinity ? this.maxDepth + this.scurry.cwd.depth() : Infinity,
      platform: this.platform,
      nocase: this.nocase,
      includeChildMatches: this.includeChildMatches
    }).stream();
  }
  streamSync() {
    return new dH1(this.patterns, this.scurry.cwd, {
      ...this.opts,
      maxDepth: this.maxDepth !== Infinity ? this.maxDepth + this.scurry.cwd.depth() : Infinity,
      platform: this.platform,
      nocase: this.nocase,
      includeChildMatches: this.includeChildMatches
    }).streamSync();
  }
  iterateSync() {
    return this.streamSync()[Symbol.iterator]();
  }
  [Symbol.iterator]() {
    return this.iterateSync();
  }
  iterate() {
    return this.stream()[Symbol.asyncIterator]();
  }
  [Symbol.asyncIterator]() {
    return this.iterate();
  }
}
constructor(A = {}) {
    super({
      objectMode: true,
      autoDestroy: true,
      highWaterMark: A.highWaterMark
    });
    let B = {
      ...Jo1,
      ...A
    };
    let {
      root: Q,
      type: Z
    } = B;
    this._fileFilter = fFA(B.fileFilter);
    this._directoryFilter = fFA(B.directoryFilter);
    let G = B.lstat ? _FA : DY9;
    if (RY9) {
      this._stat = Y => G(Y, {
        bigint: true
      });
    } else {
      this._stat = G;
    }
    this._maxDepth = B.depth ?? Jo1.depth;
    this._wantsDir = Z ? LY9.has(Z) : false;
    this._wantsFile = Z ? MY9.has(Z) : false;
    this._wantsEverything = Z === Vz.EVERYTHING_TYPE;
    this._root = xFA(Q);
    this._isDirent = !B.alwaysStat;
    this._statsProp = this._isDirent ? "dirent" : "stats";
    this._rdOptions = {
      encoding: "utf8",
      withFileTypes: this._isDirent
    };
    this.parents = [this._exploreDir(Q, 1)];
    this.reading = false;
    this.parent = undefined;
  }
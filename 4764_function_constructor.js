constructor(A = {}) {
    super();
    this.closed = false;
    this._closers = new Map();
    this._ignoredPaths = new Set();
    this._throttled = new Map();
    this._streams = new Set();
    this._symlinkPaths = new Map();
    this._watched = new Map();
    this._pendingWrites = new Map();
    this._pendingUnlinks = new Map();
    this._readyCount = 0;
    this._readyEmitted = false;
    let B = A.awaitWriteFinish;
    let Q = {
      stabilityThreshold: 2000,
      pollInterval: 100
    };
    let Z = {
      persistent: true,
      ignoreInitial: false,
      ignorePermissionErrors: false,
      interval: 100,
      binaryInterval: 300,
      followSymlinks: true,
      usePolling: false,
      atomic: true,
      ...A,
      ignored: A.ignored ? dz1(A.ignored) : dz1([]),
      awaitWriteFinish: B === true ? Q : typeof B === "object" ? {
        ...Q,
        ...B
      } : false
    };
    if (pFA) {
      Z.usePolling = true;
    }
    if (Z.atomic === undefined) {
      Z.atomic = !Z.usePolling;
    }
    let G = process.env.CHOKIDAR_USEPOLLING;
    if (G !== undefined) {
      let W = G.toLowerCase();
      if (W === "false" || W === "0") {
        Z.usePolling = false;
      } else if (W === "true" || W === "1") {
        Z.usePolling = true;
      } else {
        Z.usePolling = !!W;
      }
    }
    let Y = process.env.CHOKIDAR_INTERVAL;
    if (Y) {
      Z.interval = Number.parseInt(Y, 10);
    }
    let I = 0;
    this._emitReady = () => {
      I++;
      if (I >= this._readyCount) {
        this._emitReady = uz1;
        this._readyEmitted = true;
        process.nextTick(() => this.emit(j3.READY));
      }
    };
    this._emitRaw = (...W) => this.emit(j3.RAW, ...W);
    this._boundRemove = this._remove.bind(this);
    this.options = Z;
    this._nodeFsHandler = new zo1(this);
    Object.freeze(Z);
  }
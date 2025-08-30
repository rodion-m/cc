class gFA extends EY9 {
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
  async _read(A) {
    if (this.reading) {
      return;
    }
    this.reading = true;
    try {
      while (!this.destroyed && A > 0) {
        let B = this.parent;
        let Q = B && B.files;
        if (Q && Q.length > 0) {
          let {
            path: Z,
            depth: G
          } = B;
          let Y = Q.splice(0, A).map(W => this._formatEntry(W, Z));
          let I = await Promise.all(Y);
          for (let W of I) {
            if (!W) {
              continue;
            }
            if (this.destroyed) {
              return;
            }
            let J = await this._getEntryType(W);
            if (J === "directory" && this._directoryFilter(W)) {
              if (G <= this._maxDepth) {
                this.parents.push(this._exploreDir(W.fullPath, G + 1));
              }
              if (this._wantsDir) {
                this.push(W);
                A--;
              }
            } else if ((J === "file" || this._includeAsFile(W)) && this._fileFilter(W)) {
              if (this._wantsFile) {
                this.push(W);
                A--;
              }
            }
          }
        } else {
          let Z = this.parents.pop();
          if (!Z) {
            this.push(null);
            break;
          }
          this.parent = await Z;
          if (this.destroyed) {
            return;
          }
        }
      }
    } catch (B) {
      this.destroy(B);
    } finally {
      this.reading = false;
    }
  }
  async _exploreDir(A, B) {
    let Q;
    try {
      Q = await CY9(A, this._rdOptions);
    } catch (Z) {
      this._onError(Z);
    }
    return {
      files: Q,
      depth: B,
      path: A
    };
  }
  async _formatEntry(A, B) {
    let Q;
    let Z = this._isDirent ? A.name : A;
    try {
      let G = xFA(wY9(B, Z));
      Q = {
        path: $Y9(this._root, G),
        fullPath: G,
        basename: Z
      };
      Q[this._statsProp] = this._isDirent ? A : await this._stat(G);
    } catch (G) {
      this._onError(G);
      return;
    }
    return Q;
  }
  _onError(A) {
    if (OY9(A) && !this.destroyed) {
      this.emit("warn", A);
    } else {
      this.destroy(A);
    }
  }
  async _getEntryType(A) {
    if (!A && this._statsProp in A) {
      return "";
    }
    let B = A[this._statsProp];
    if (B.isFile()) {
      return "file";
    }
    if (B.isDirectory()) {
      return "directory";
    }
    if (B && B.isSymbolicLink()) {
      let Q = A.fullPath;
      try {
        let Z = await UY9(Q);
        let G = await _FA(Z);
        if (G.isFile()) {
          return "file";
        }
        if (G.isDirectory()) {
          let Y = Z.length;
          if (Q.startsWith(Z) && Q.substr(Y, 1) === qY9) {
            let I = new Error(`Circular symlink detected: "${Q}" points to "${Z}"`);
            I.code = hFA;
            return this._onError(I);
          }
          return "directory";
        }
      } catch (Z) {
        this._onError(Z);
        return "";
      }
    }
  }
  _includeAsFile(A) {
    let B = A && A[this._statsProp];
    return B && this._wantsEverything && !B.isDirectory();
  }
}
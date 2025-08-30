class VD0 {
  constructor(A) {
    this._abortController = new AbortController();
    this._readBuffer = new yZ1();
    this._stderrStream = null;
    this._serverParams = A;
    if (A.stderr === "pipe" || A.stderr === "overlapped") {
      this._stderrStream = new V_6();
    }
  }
  async start() {
    if (this._process) {
      throw new Error("StdioClientTransport already started! If using Client class, note that connect() calls start() automatically.");
    }
    return new Promise((A, B) => {
      var G;
      var Y;
      var I;
      this._process = _2B.default(this._serverParams.command, this._serverParams.args ?? [], {
        env: {
          ...H_6(),
          ...this._serverParams.env
        },
        stdio: ["pipe", "pipe", this._serverParams.stderr ?? "inherit"],
        shell: false,
        signal: this._abortController.signal,
        windowsHide: Jk1.platform === "win32" && z_6(),
        cwd: this._serverParams.cwd
      });
      this._process.on("error", W => {
        var J;
        var X;
        if (W.name === "AbortError") {
          if ((J = this.onclose) !== null && J !== undefined) {
            J.call(this);
          }
          return;
        }
        B(W);
        if ((X = this.onerror) !== null && X !== undefined) {
          X.call(this, W);
        }
      });
      this._process.on("spawn", () => {
        A();
      });
      this._process.on("close", W => {
        var J;
        this._process = undefined;
        if ((J = this.onclose) !== null && J !== undefined) {
          J.call(this);
        }
      });
      if ((G = this._process.stdin) !== null && G !== undefined) {
        G.on("error", W => {
          var J;
          if ((J = this.onerror) !== null && J !== undefined) {
            J.call(this, W);
          }
        });
      }
      if ((Y = this._process.stdout) !== null && Y !== undefined) {
        Y.on("data", W => {
          this._readBuffer.append(W);
          this.processReadBuffer();
        });
      }
      if ((I = this._process.stdout) !== null && I !== undefined) {
        I.on("error", W => {
          var J;
          if ((J = this.onerror) !== null && J !== undefined) {
            J.call(this, W);
          }
        });
      }
      if (this._stderrStream && this._process.stderr) {
        this._process.stderr.pipe(this._stderrStream);
      }
    });
  }
  get stderr() {
    if (this._stderrStream) {
      return this._stderrStream;
    }
    return this._process?.stderr ?? null;
  }
  get pid() {
    return this._process?.pid ?? null;
  }
  processReadBuffer() {
    var A;
    var B;
    while (true) {
      try {
        let Q = this._readBuffer.readMessage();
        if (Q === null) {
          break;
        }
        if ((A = this.onmessage) !== null && A !== undefined) {
          A.call(this, Q);
        }
      } catch (Q) {
        if ((B = this.onerror) !== null && B !== undefined) {
          B.call(this, Q);
        }
      }
    }
  }
  async close() {
    this._abortController.abort();
    this._process = undefined;
    this._readBuffer.clear();
  }
  send(A) {
    return new Promise(B => {
      if (!this._process?.stdin) {
        throw new Error("Not connected");
      }
      let Z = Wk1(A);
      if (this._process.stdin.write(Z)) {
        B();
      } else {
        this._process.stdin.once("drain", B);
      }
    });
  }
}
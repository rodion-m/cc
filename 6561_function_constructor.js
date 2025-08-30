constructor(A) {
    this._abortController = new AbortController();
    this._readBuffer = new yZ1();
    this._stderrStream = null;
    this._serverParams = A;
    if (A.stderr === "pipe" || A.stderr === "overlapped") {
      this._stderrStream = new V_6();
    }
  }
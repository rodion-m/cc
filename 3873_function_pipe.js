pipe(A, B) {
    if (this[aG]) {
      return A;
    }
    this[Iz] = false;
    let Q = this[Ny];
    B = B || {};
    if (A === B8A.stdout || A === B8A.stderr) {
      B.end = false;
    } else {
      B.end = B.end !== false;
    }
    B.proxyErrors = !!B.proxyErrors;
    if (Q) {
      if (B.end) {
        A.end();
      }
    } else {
      this[dF].push(!B.proxyErrors ? new cs1(this, A, B) : new I8A(this, A, B));
      if (this[KN]) {
        UQ1(() => this[Wi]());
      } else {
        this[Wi]();
      }
    }
    return A;
  }
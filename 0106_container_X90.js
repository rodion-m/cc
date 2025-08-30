class X90 {
    constructor({
      abort: A,
      socket: B,
      request: Q,
      contentLength: Z,
      client: G,
      expectsPayload: Y,
      header: I
    }) {
      this.socket = B;
      this.request = Q;
      this.contentLength = Z;
      this.client = G;
      this.bytesWritten = 0;
      this.expectsPayload = Y;
      this.header = I;
      this.abort = A;
      B[Nk] = true;
    }
    write(A) {
      let {
        socket: B,
        request: Q,
        contentLength: Z,
        client: G,
        bytesWritten: Y,
        expectsPayload: I,
        header: W
      } = this;
      if (B[hC]) {
        throw B[hC];
      }
      if (B.destroyed) {
        return false;
      }
      let J = Buffer.byteLength(A);
      if (!J) {
        return true;
      }
      if (Z !== null && Y + J > Z) {
        if (G[I90]) {
          throw new eh();
        }
        process.emitWarning(new eh());
      }
      B.cork();
      if (Y === 0) {
        if (!I && Q.reset !== false) {
          B[uK] = true;
        }
        if (Z === null) {
          B.write(`${W}transfer-encoding: chunked\r
`, "latin1");
        } else {
          B.write(`${W}content-length: ${Z}\r
\r
`, "latin1");
        }
      }
      if (Z === null) {
        B.write(`\r
${J.toString(16)}\r
`, "latin1");
      }
      this.bytesWritten += J;
      let X = B.write(A);
      B.uncork();
      Q.onBodySent(A);
      if (!X) {
        if (B[LG].timeout && B[LG].timeoutType === na) {
          if (B[LG].timeout.refresh) {
            B[LG].timeout.refresh();
          }
        }
      }
      return X;
    }
    end() {
      let {
        socket: A,
        contentLength: B,
        client: Q,
        bytesWritten: Z,
        expectsPayload: G,
        header: Y,
        request: I
      } = this;
      I.onRequestSent();
      A[Nk] = false;
      if (A[hC]) {
        throw A[hC];
      }
      if (A.destroyed) {
        return;
      }
      if (Z === 0) {
        if (G) {
          A.write(`${Y}content-length: 0\r
\r
`, "latin1");
        } else {
          A.write(`${Y}\r
`, "latin1");
        }
      } else if (B === null) {
        A.write(`\r
0\r
\r
`, "latin1");
      }
      if (B !== null && Z !== B) {
        if (Q[I90]) {
          throw new eh();
        } else {
          process.emitWarning(new eh());
        }
      }
      if (A[LG].timeout && A[LG].timeoutType === na) {
        if (A[LG].timeout.refresh) {
          A[LG].timeout.refresh();
        }
      }
      Q[qk]();
    }
    destroy(A) {
      let {
        socket: B,
        client: Q,
        abort: Z
      } = this;
      B[Nk] = false;
      if (A) {
        J9(Q[nX] <= 1, "pipeline should only contain this request");
        Z(A);
      }
    }
  }
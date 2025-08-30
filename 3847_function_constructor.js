constructor(...A) {
    let B = A[0] || {};
    super();
    if (B.objectMode && typeof B.encoding === "string") {
      throw new TypeError("Encoding and objectMode may not be used together");
    }
    if (OQ9(B)) {
      this[mX] = true;
      this[C$] = null;
    } else if (RQ9(B)) {
      this[C$] = B.encoding;
      this[mX] = false;
    } else {
      this[mX] = false;
      this[C$] = null;
    }
    this[KN] = !!B.async;
    this[Ii] = this[C$] ? new UQ9(this[C$]) : null;
    if (B && B.debugExposeBuffer === true) {
      Object.defineProperty(this, "buffer", {
        get: () => this[NW]
      });
    }
    if (B && B.debugExposePipes === true) {
      Object.defineProperty(this, "pipes", {
        get: () => this[dF]
      });
    }
    let {
      signal: Q
    } = B;
    if (Q) {
      this[CQ1] = Q;
      if (Q.aborted) {
        this[ms1]();
      } else {
        Q.addEventListener("abort", () => this[ms1]());
      }
    }
  }
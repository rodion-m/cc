class rf extends ds1 {
  [qW] = false;
  [DQ1] = false;
  [dF] = [];
  [NW] = [];
  [mX];
  [C$];
  [KN];
  [Ii];
  [OR] = false;
  [Ny] = false;
  [jH1] = false;
  [yH1] = false;
  [zQ1] = null;
  [LW] = 0;
  [aG] = false;
  [CQ1];
  [xH1] = false;
  [sf] = 0;
  [Iz] = false;
  writable = true;
  readable = true;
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
  get bufferLength() {
    return this[LW];
  }
  get encoding() {
    return this[C$];
  }
  set encoding(A) {
    throw new Error("Encoding must be set at instantiation time");
  }
  setEncoding(A) {
    throw new Error("Encoding must be set at instantiation time");
  }
  get objectMode() {
    return this[mX];
  }
  set objectMode(A) {
    throw new Error("objectMode must be set at instantiation time");
  }
  get async() {
    return this[KN];
  }
  set async(A) {
    this[KN] = this[KN] || !!A;
  }
  [ms1]() {
    this[xH1] = true;
    this.emit("abort", this[CQ1]?.reason);
    this.destroy(this[CQ1]?.reason);
  }
  get aborted() {
    return this[xH1];
  }
  set aborted(A) {}
  write(A, B, Q) {
    if (this[xH1]) {
      return false;
    }
    if (this[OR]) {
      throw new Error("write after end");
    }
    if (this[aG]) {
      this.emit("error", Object.assign(new Error("Cannot call write after a stream was destroyed"), {
        code: "ERR_STREAM_DESTROYED"
      }));
      return true;
    }
    if (typeof B === "function") {
      Q = B;
      B = "utf8";
    }
    if (!B) {
      B = "utf8";
    }
    let Z = this[KN] ? UQ1 : qQ9;
    if (!this[mX] && !Buffer.isBuffer(A)) {
      if (MQ9(A)) {
        A = Buffer.from(A.buffer, A.byteOffset, A.byteLength);
      } else if (LQ9(A)) {
        A = Buffer.from(A);
      } else if (typeof A !== "string") {
        throw new Error("Non-contiguous data written to non-objectMode stream");
      }
    }
    if (this[mX]) {
      if (this[qW] && this[LW] !== 0) {
        this[kH1](true);
      }
      if (this[qW]) {
        this.emit("data", A);
      } else {
        this[fs1](A);
      }
      if (this[LW] !== 0) {
        this.emit("readable");
      }
      if (Q) {
        Z(Q);
      }
      return this[qW];
    }
    if (!A.length) {
      if (this[LW] !== 0) {
        this.emit("readable");
      }
      if (Q) {
        Z(Q);
      }
      return this[qW];
    }
    if (typeof A === "string" && (B !== this[C$] || !!this[Ii]?.lastNeed)) {
      A = Buffer.from(A, B);
    }
    if (Buffer.isBuffer(A) && this[C$]) {
      A = this[Ii].write(A);
    }
    if (this[qW] && this[LW] !== 0) {
      this[kH1](true);
    }
    if (this[qW]) {
      this.emit("data", A);
    } else {
      this[fs1](A);
    }
    if (this[LW] !== 0) {
      this.emit("readable");
    }
    if (Q) {
      Z(Q);
    }
    return this[qW];
  }
  read(A) {
    if (this[aG]) {
      return null;
    }
    this[Iz] = false;
    if (this[LW] === 0 || A === 0 || A && A > this[LW]) {
      this[RR]();
      return null;
    }
    if (this[mX]) {
      A = null;
    }
    if (this[NW].length > 1 && !this[mX]) {
      this[NW] = [this[C$] ? this[NW].join("") : Buffer.concat(this[NW], this[LW])];
    }
    let B = this[Q8A](A || null, this[NW][0]);
    this[RR]();
    return B;
  }
  [Q8A](A, B) {
    if (this[mX]) {
      this[_H1]();
    } else {
      let Q = B;
      if (A === Q.length || A === null) {
        this[_H1]();
      } else if (typeof Q === "string") {
        this[NW][0] = Q.slice(A);
        B = Q.slice(0, A);
        this[LW] -= A;
      } else {
        this[NW][0] = Q.subarray(A);
        B = Q.subarray(0, A);
        this[LW] -= A;
      }
    }
    this.emit("data", B);
    if (!this[NW].length && !this[OR]) {
      this.emit("drain");
    }
    return B;
  }
  end(A, B, Q) {
    if (typeof A === "function") {
      Q = A;
      A = undefined;
    }
    if (typeof B === "function") {
      Q = B;
      B = "utf8";
    }
    if (A !== undefined) {
      this.write(A, B);
    }
    if (Q) {
      this.once("end", Q);
    }
    this[OR] = true;
    this.writable = false;
    if (this[qW] || !this[DQ1]) {
      this[RR]();
    }
    return this;
  }
  [Wi]() {
    if (this[aG]) {
      return;
    }
    if (!this[sf] && !this[dF].length) {
      this[Iz] = true;
    }
    this[DQ1] = false;
    this[qW] = true;
    this.emit("resume");
    if (this[NW].length) {
      this[kH1]();
    } else if (this[OR]) {
      this[RR]();
    } else {
      this.emit("drain");
    }
  }
  resume() {
    return this[Wi]();
  }
  pause() {
    this[qW] = false;
    this[DQ1] = true;
    this[Iz] = false;
  }
  get destroyed() {
    return this[aG];
  }
  get flowing() {
    return this[qW];
  }
  get paused() {
    return this[DQ1];
  }
  [fs1](A) {
    if (this[mX]) {
      this[LW] += 1;
    } else {
      this[LW] += A.length;
    }
    this[NW].push(A);
  }
  [_H1]() {
    if (this[mX]) {
      this[LW] -= 1;
    } else {
      this[LW] -= this[NW][0].length;
    }
    return this[NW].shift();
  }
  [kH1](A = false) {
    do ; while (this[Z8A](this[_H1]()) && this[NW].length);
    if (!A && !this[NW].length && !this[OR]) {
      this.emit("drain");
    }
  }
  [Z8A](A) {
    this.emit("data", A);
    return this[qW];
  }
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
  unpipe(A) {
    let B = this[dF].find(Q => Q.dest === A);
    if (B) {
      if (this[dF].length === 1) {
        if (this[qW] && this[sf] === 0) {
          this[qW] = false;
        }
        this[dF] = [];
      } else {
        this[dF].splice(this[dF].indexOf(B), 1);
      }
      B.unpipe();
    }
  }
  addListener(A, B) {
    return this.on(A, B);
  }
  on(A, B) {
    let Q = super.on(A, B);
    if (A === "data") {
      this[Iz] = false;
      this[sf]++;
      if (!this[dF].length && !this[qW]) {
        this[Wi]();
      }
    } else if (A === "readable" && this[LW] !== 0) {
      super.emit("readable");
    } else if (NQ9(A) && this[Ny]) {
      super.emit(A);
      this.removeAllListeners(A);
    } else if (A === "error" && this[zQ1]) {
      let Z = B;
      if (this[KN]) {
        UQ1(() => Z.call(this, this[zQ1]));
      } else {
        Z.call(this, this[zQ1]);
      }
    }
    return Q;
  }
  removeListener(A, B) {
    return this.off(A, B);
  }
  off(A, B) {
    let Q = super.off(A, B);
    if (A === "data") {
      this[sf] = this.listeners("data").length;
      if (this[sf] === 0 && !this[Iz] && !this[dF].length) {
        this[qW] = false;
      }
    }
    return Q;
  }
  removeAllListeners(A) {
    let B = super.removeAllListeners(A);
    if (A === "data" || A === undefined) {
      this[sf] = 0;
      if (!this[Iz] && !this[dF].length) {
        this[qW] = false;
      }
    }
    return B;
  }
  get emittedEnd() {
    return this[Ny];
  }
  [RR]() {
    if (!this[jH1] && !this[Ny] && !this[aG] && this[NW].length === 0 && this[OR]) {
      this[jH1] = true;
      this.emit("end");
      this.emit("prefinish");
      this.emit("finish");
      if (this[yH1]) {
        this.emit("close");
      }
      this[jH1] = false;
    }
  }
  emit(A, ...B) {
    let Q = B[0];
    if (A !== "error" && A !== "close" && A !== aG && this[aG]) {
      return false;
    } else if (A === "data") {
      if (!this[mX] && !Q) {
        return false;
      } else if (this[KN]) {
        UQ1(() => this[gs1](Q));
        return true;
      } else {
        return this[gs1](Q);
      }
    } else if (A === "end") {
      return this[G8A]();
    } else if (A === "close") {
      this[yH1] = true;
      if (!this[Ny] && !this[aG]) {
        return false;
      }
      let G = super.emit("close");
      this.removeAllListeners("close");
      return G;
    } else if (A === "error") {
      this[zQ1] = Q;
      super.emit(hs1, Q);
      let G = !this[CQ1] || this.listeners("error").length ? super.emit("error", Q) : false;
      this[RR]();
      return G;
    } else if (A === "resume") {
      let G = super.emit("resume");
      this[RR]();
      return G;
    } else if (A === "finish" || A === "prefinish") {
      let G = super.emit(A);
      this.removeAllListeners(A);
      return G;
    }
    let Z = super.emit(A, ...B);
    this[RR]();
    return Z;
  }
  [gs1](A) {
    for (let Q of this[dF]) {
      if (Q.dest.write(A) === false) {
        this.pause();
      }
    }
    let B = this[Iz] ? false : super.emit("data", A);
    this[RR]();
    return B;
  }
  [G8A]() {
    if (this[Ny]) {
      return false;
    }
    this[Ny] = true;
    this.readable = false;
    if (this[KN]) {
      UQ1(() => this[us1]());
      return true;
    } else {
      return this[us1]();
    }
  }
  [us1]() {
    if (this[Ii]) {
      let B = this[Ii].end();
      if (B) {
        for (let Q of this[dF]) {
          Q.dest.write(B);
        }
        if (!this[Iz]) {
          super.emit("data", B);
        }
      }
    }
    for (let B of this[dF]) {
      B.end();
    }
    let A = super.emit("end");
    this.removeAllListeners("end");
    return A;
  }
  async collect() {
    let A = Object.assign([], {
      dataLength: 0
    });
    if (!this[mX]) {
      A.dataLength = 0;
    }
    let B = this.promise();
    this.on("data", Q => {
      A.push(Q);
      if (!this[mX]) {
        A.dataLength += Q.length;
      }
    });
    await B;
    return A;
  }
  async concat() {
    if (this[mX]) {
      throw new Error("cannot concat in objectMode");
    }
    let A = await this.collect();
    if (this[C$]) {
      return A.join("");
    } else {
      return Buffer.concat(A, A.dataLength);
    }
  }
  async promise() {
    return new Promise((A, B) => {
      this.on(aG, () => B(new Error("stream destroyed")));
      this.on("error", Q => B(Q));
      this.on("end", () => A());
    });
  }
  [Symbol.asyncIterator]() {
    this[Iz] = false;
    let A = false;
    let B = async () => {
      this.pause();
      A = true;
      return {
        value: undefined,
        done: true
      };
    };
    return {
      next: () => {
        if (A) {
          return B();
        }
        let Z = this.read();
        if (Z !== null) {
          return Promise.resolve({
            done: false,
            value: Z
          });
        }
        if (this[OR]) {
          return B();
        }
        let G;
        let Y;
        let I = F => {
          this.off("data", W);
          this.off("end", J);
          this.off(aG, X);
          B();
          Y(F);
        };
        let W = F => {
          this.off("error", I);
          this.off("end", J);
          this.off(aG, X);
          this.pause();
          G({
            value: F,
            done: !!this[OR]
          });
        };
        let J = () => {
          this.off("error", I);
          this.off("data", W);
          this.off(aG, X);
          B();
          G({
            done: true,
            value: undefined
          });
        };
        let X = () => I(new Error("stream destroyed"));
        return new Promise((F, V) => {
          Y = V;
          G = F;
          this.once(aG, X);
          this.once("error", I);
          this.once("end", J);
          this.once("data", W);
        });
      },
      throw: B,
      return: B,
      [Symbol.asyncIterator]() {
        return this;
      }
    };
  }
  [Symbol.iterator]() {
    this[Iz] = false;
    let A = false;
    let B = () => {
      this.pause();
      this.off(hs1, B);
      this.off(aG, B);
      this.off("end", B);
      A = true;
      return {
        done: true,
        value: undefined
      };
    };
    let Q = () => {
      if (A) {
        return B();
      }
      let Z = this.read();
      if (Z === null) {
        return B();
      } else {
        return {
          done: false,
          value: Z
        };
      }
    };
    this.once("end", B);
    this.once(hs1, B);
    this.once(aG, B);
    return {
      next: Q,
      throw: B,
      return: B,
      [Symbol.iterator]() {
        return this;
      }
    };
  }
  destroy(A) {
    if (this[aG]) {
      if (A) {
        this.emit("error", A);
      } else {
        this.emit(aG);
      }
      return this;
    }
    this[aG] = true;
    this[Iz] = true;
    this[NW].length = 0;
    this[LW] = 0;
    let B = this;
    if (typeof B.close === "function" && !this[yH1]) {
      B.close();
    }
    if (A) {
      this.emit("error", A);
    } else {
      this.emit(aG);
    }
    return this;
  }
  static get isStream() {
    return EQ9;
  }
}
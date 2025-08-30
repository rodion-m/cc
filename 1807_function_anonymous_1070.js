(L$8, woA) => {
  var DoA = X1("node:assert");
  var {
    Readable: z34
  } = X1("node:stream");
  var {
    RequestAbortedError: CoA,
    NotSupportedError: D34,
    InvalidArgumentError: C34,
    AbortError: x90
  } = E8();
  var UoA = s4();
  var {
    ReadableStreamFrom: U34
  } = s4();
  var wz = Symbol("kConsume");
  var $61 = Symbol("kReading");
  var jk = Symbol("kBody");
  var VoA = Symbol("kAbort");
  var EoA = Symbol("kContentType");
  var KoA = Symbol("kContentLength");
  var E34 = () => {};
  class $oA extends z34 {
    constructor({
      resume: A,
      abort: B,
      contentType: Q = "",
      contentLength: Z,
      highWaterMark: G = 65536
    }) {
      super({
        autoDestroy: true,
        read: A,
        highWaterMark: G
      });
      this._readableState.dataEmitted = false;
      this[VoA] = B;
      this[wz] = null;
      this[jk] = null;
      this[EoA] = Q;
      this[KoA] = Z;
      this[$61] = false;
    }
    destroy(A) {
      if (!A && !this._readableState.endEmitted) {
        A = new CoA();
      }
      if (A) {
        this[VoA]();
      }
      return super.destroy(A);
    }
    _destroy(A, B) {
      if (!this[$61]) {
        setImmediate(() => {
          B(A);
        });
      } else {
        B(A);
      }
    }
    on(A, ...B) {
      if (A === "data" || A === "readable") {
        this[$61] = true;
      }
      return super.on(A, ...B);
    }
    addListener(A, ...B) {
      return this.on(A, ...B);
    }
    off(A, ...B) {
      let Q = super.off(A, ...B);
      if (A === "data" || A === "readable") {
        this[$61] = this.listenerCount("data") > 0 || this.listenerCount("readable") > 0;
      }
      return Q;
    }
    removeListener(A, ...B) {
      return this.off(A, ...B);
    }
    push(A) {
      if (this[wz] && A !== null) {
        b90(this[wz], A);
        if (this[$61]) {
          return super.push(A);
        } else {
          return true;
        }
      }
      return super.push(A);
    }
    async text() {
      return w61(this, "text");
    }
    async json() {
      return w61(this, "json");
    }
    async blob() {
      return w61(this, "blob");
    }
    async bytes() {
      return w61(this, "bytes");
    }
    async arrayBuffer() {
      return w61(this, "arrayBuffer");
    }
    async formData() {
      throw new D34();
    }
    get bodyUsed() {
      return UoA.isDisturbed(this);
    }
    get body() {
      if (!this[jk]) {
        this[jk] = U34(this);
        if (this[wz]) {
          this[jk].getReader();
          DoA(this[jk].locked);
        }
      }
      return this[jk];
    }
    async dump(A) {
      let B = Number.isFinite(A?.limit) ? A.limit : 131072;
      let Q = A?.signal;
      if (Q != null && (typeof Q !== "object" || !("aborted" in Q))) {
        throw new C34("signal must be an AbortSignal");
      }
      Q?.throwIfAborted();
      if (this._readableState.closeEmitted) {
        return null;
      }
      return await new Promise((Z, G) => {
        if (this[KoA] > B) {
          this.destroy(new x90());
        }
        let Y = () => {
          this.destroy(Q.reason ?? new x90());
        };
        Q?.addEventListener("abort", Y);
        this.on("close", function () {
          Q?.removeEventListener("abort", Y);
          if (Q?.aborted) {
            G(Q.reason ?? new x90());
          } else {
            Z(null);
          }
        }).on("error", E34).on("data", function (I) {
          B -= I.length;
          if (B <= 0) {
            this.destroy();
          }
        }).resume();
      });
    }
  }
  function $34(A) {
    return A[jk] && A[jk].locked === true || A[wz];
  }
  function w34(A) {
    return UoA.isDisturbed(A) || $34(A);
  }
  async function w61(A, B) {
    DoA(!A[wz]);
    return new Promise((Q, Z) => {
      if (w34(A)) {
        let G = A._readableState;
        if (G.destroyed && G.closeEmitted === false) {
          A.on("error", Y => {
            Z(Y);
          }).on("close", () => {
            Z(new TypeError("unusable"));
          });
        } else {
          Z(G.errored ?? new TypeError("unusable"));
        }
      } else {
        queueMicrotask(() => {
          A[wz] = {
            type: B,
            stream: A,
            resolve: Q,
            reject: Z,
            length: 0,
            body: []
          };
          A.on("error", function (G) {
            f90(this[wz], G);
          }).on("close", function () {
            if (this[wz].body !== null) {
              f90(this[wz], new CoA());
            }
          });
          q34(A[wz]);
        });
      }
    });
  }
  function q34(A) {
    if (A.body === null) {
      return;
    }
    let {
      _readableState: B
    } = A.stream;
    if (B.bufferIndex) {
      let Q = B.bufferIndex;
      let Z = B.buffer.length;
      for (let G = Q; G < Z; G++) {
        b90(A, B.buffer[G]);
      }
    } else {
      for (let Q of B.buffer) {
        b90(A, Q);
      }
    }
    if (B.endEmitted) {
      zoA(this[wz]);
    } else {
      A.stream.on("end", function () {
        zoA(this[wz]);
      });
    }
    A.stream.resume();
    while (A.stream.read() != null);
  }
  function v90(A, B) {
    if (A.length === 0 || B === 0) {
      return "";
    }
    let Q = A.length === 1 ? A[0] : Buffer.concat(A, B);
    let Z = Q.length;
    let G = Z > 2 && Q[0] === 239 && Q[1] === 187 && Q[2] === 191 ? 3 : 0;
    return Q.utf8Slice(G, Z);
  }
  function HoA(A, B) {
    if (A.length === 0 || B === 0) {
      return new Uint8Array(0);
    }
    if (A.length === 1) {
      return new Uint8Array(A[0]);
    }
    let Q = new Uint8Array(Buffer.allocUnsafeSlow(B).buffer);
    let Z = 0;
    for (let G = 0; G < A.length; ++G) {
      let Y = A[G];
      Q.set(Y, Z);
      Z += Y.length;
    }
    return Q;
  }
  function zoA(A) {
    let {
      type: B,
      body: Q,
      resolve: Z,
      stream: G,
      length: Y
    } = A;
    try {
      if (B === "text") {
        Z(v90(Q, Y));
      } else if (B === "json") {
        Z(JSON.parse(v90(Q, Y)));
      } else if (B === "arrayBuffer") {
        Z(HoA(Q, Y).buffer);
      } else if (B === "blob") {
        Z(new Blob(Q, {
          type: G[EoA]
        }));
      } else if (B === "bytes") {
        Z(HoA(Q, Y));
      }
      f90(A);
    } catch (I) {
      G.destroy(I);
    }
  }
  function b90(A, B) {
    A.length += B.length;
    A.body.push(B);
  }
  function f90(A, B) {
    if (A.body === null) {
      return;
    }
    if (B) {
      A.reject(B);
    } else {
      A.resolve();
    }
    A.type = null;
    A.stream = null;
    A.resolve = null;
    A.reject = null;
    A.length = 0;
    A.body = null;
  }
  woA.exports = {
    Readable: $oA,
    chunksDecode: v90
  };
}
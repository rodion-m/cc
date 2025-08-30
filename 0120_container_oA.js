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
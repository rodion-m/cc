class ZsA extends v44 {
    #A;
    constructor(A) {
      super();
      this.#A = A;
    }
    _transform(A, B, Q) {
      if (!this._inflateStream) {
        if (A.length === 0) {
          Q();
          return;
        }
        this._inflateStream = (A[0] & 15) === 8 ? paA.createInflate(this.#A) : paA.createInflateRaw(this.#A);
        this._inflateStream.on("data", this.push.bind(this));
        this._inflateStream.on("end", () => this.push(null));
        this._inflateStream.on("error", Z => this.destroy(Z));
      }
      this._inflateStream.write(A, B, Q);
    }
    _final(A) {
      if (this._inflateStream) {
        this._inflateStream.end();
        this._inflateStream = null;
      }
      A();
    }
  }
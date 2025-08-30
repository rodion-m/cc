class KzA extends HF9.Writable {
    constructor() {
      super(...arguments);
      this.buffers = [];
      this.limit = Infinity;
      this.bytesBuffered = 0;
    }
    _write(A, B, Q) {
      this.buffers.push(A);
      this.bytesBuffered += A.byteLength ?? 0;
      if (this.bytesBuffered >= this.limit) {
        let G = this.bytesBuffered - this.limit;
        let Y = this.buffers[this.buffers.length - 1];
        this.buffers[this.buffers.length - 1] = Y.subarray(0, Y.byteLength - G);
        this.emit("finish");
      }
      Q();
    }
  }
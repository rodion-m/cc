HzA => {
  Object.defineProperty(HzA, "__esModule", {
    value: true
  });
  HzA.headStream = undefined;
  var HF9 = X1("stream");
  var zF9 = VzA();
  var DF9 = uy();
  var CF9 = (A, B) => {
    if (DF9.isReadableStream(A)) {
      return zF9.headStream(A, B);
    }
    return new Promise((Q, Z) => {
      let G = new KzA();
      G.limit = B;
      A.pipe(G);
      A.on("error", Y => {
        G.end();
        Z(Y);
      });
      G.on("error", Z);
      G.on("finish", function () {
        let Y = new Uint8Array(Buffer.concat(this.buffers));
        Q(Y);
      });
    });
  };
  HzA.headStream = CF9;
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
}
(Dw8, K02) => {
  var {
    createInflateRaw: kW4,
    Z_DEFAULT_WINDOWBITS: _W4
  } = X1("node:zlib");
  var {
    isValidClientWindowBits: xW4
  } = f61();
  var vW4 = Buffer.from([0, 0, 255, 255]);
  var Yq1 = Symbol("kBuffer");
  var Iq1 = Symbol("kLength");
  class V02 {
    #A;
    #B = {};
    constructor(A) {
      this.#B.serverNoContextTakeover = A.has("server_no_context_takeover");
      this.#B.serverMaxWindowBits = A.get("server_max_window_bits");
    }
    decompress(A, B, Q) {
      if (!this.#A) {
        let Z = _W4;
        if (this.#B.serverMaxWindowBits) {
          if (!xW4(this.#B.serverMaxWindowBits)) {
            Q(new Error("Invalid server_max_window_bits"));
            return;
          }
          Z = Number.parseInt(this.#B.serverMaxWindowBits);
        }
        this.#A = kW4({
          windowBits: Z
        });
        this.#A[Yq1] = [];
        this.#A[Iq1] = 0;
        this.#A.on("data", G => {
          this.#A[Yq1].push(G);
          this.#A[Iq1] += G.length;
        });
        this.#A.on("error", G => {
          this.#A = null;
          Q(G);
        });
      }
      this.#A.write(A);
      if (B) {
        this.#A.write(vW4);
      }
      this.#A.flush(() => {
        let Z = Buffer.concat(this.#A[Yq1], this.#A[Iq1]);
        this.#A[Yq1].length = 0;
        this.#A[Iq1] = 0;
        Q(null, Z);
      });
    }
  }
  K02.exports = {
    PerMessageDeflate: V02
  };
}
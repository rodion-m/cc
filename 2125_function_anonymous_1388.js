(y_8, LR2) => {
  var n81 = X1("zlib");
  var $R2 = i81();
  var lt4 = ER2();
  var {
    kStatusCode: wR2
  } = QP();
  var pt4 = Buffer[Symbol.species];
  var it4 = Buffer.from([0, 0, 255, 255]);
  var BR1 = Symbol("permessage-deflate");
  var ZP = Symbol("total-length");
  var Ro = Symbol("callback");
  var T_ = Symbol("buffers");
  var To = Symbol("error");
  var AR1;
  class qR2 {
    constructor(A, B, Q) {
      this._maxPayload = Q | 0;
      this._options = A || {};
      this._threshold = this._options.threshold !== undefined ? this._options.threshold : 1024;
      this._isServer = !!B;
      this._deflate = null;
      this._inflate = null;
      this.params = null;
      if (!AR1) {
        let Z = this._options.concurrencyLimit !== undefined ? this._options.concurrencyLimit : 10;
        AR1 = new lt4(Z);
      }
    }
    static get extensionName() {
      return "permessage-deflate";
    }
    offer() {
      let A = {};
      if (this._options.serverNoContextTakeover) {
        A.server_no_context_takeover = true;
      }
      if (this._options.clientNoContextTakeover) {
        A.client_no_context_takeover = true;
      }
      if (this._options.serverMaxWindowBits) {
        A.server_max_window_bits = this._options.serverMaxWindowBits;
      }
      if (this._options.clientMaxWindowBits) {
        A.client_max_window_bits = this._options.clientMaxWindowBits;
      } else if (this._options.clientMaxWindowBits == null) {
        A.client_max_window_bits = true;
      }
      return A;
    }
    accept(A) {
      A = this.normalizeParams(A);
      this.params = this._isServer ? this.acceptAsServer(A) : this.acceptAsClient(A);
      return this.params;
    }
    cleanup() {
      if (this._inflate) {
        this._inflate.close();
        this._inflate = null;
      }
      if (this._deflate) {
        let A = this._deflate[Ro];
        this._deflate.close();
        this._deflate = null;
        if (A) {
          A(new Error("The deflate stream was closed while data was being processed"));
        }
      }
    }
    acceptAsServer(A) {
      let B = this._options;
      let Q = A.find(Z => {
        if (B.serverNoContextTakeover === false && Z.server_no_context_takeover || Z.server_max_window_bits && (B.serverMaxWindowBits === false || typeof B.serverMaxWindowBits === "number" && B.serverMaxWindowBits > Z.server_max_window_bits) || typeof B.clientMaxWindowBits === "number" && !Z.client_max_window_bits) {
          return false;
        }
        return true;
      });
      if (!Q) {
        throw new Error("None of the extension offers can be accepted");
      }
      if (B.serverNoContextTakeover) {
        Q.server_no_context_takeover = true;
      }
      if (B.clientNoContextTakeover) {
        Q.client_no_context_takeover = true;
      }
      if (typeof B.serverMaxWindowBits === "number") {
        Q.server_max_window_bits = B.serverMaxWindowBits;
      }
      if (typeof B.clientMaxWindowBits === "number") {
        Q.client_max_window_bits = B.clientMaxWindowBits;
      } else if (Q.client_max_window_bits === true || B.clientMaxWindowBits === false) {
        delete Q.client_max_window_bits;
      }
      return Q;
    }
    acceptAsClient(A) {
      let B = A[0];
      if (this._options.clientNoContextTakeover === false && B.client_no_context_takeover) {
        throw new Error("Unexpected parameter \"client_no_context_takeover\"");
      }
      if (!B.client_max_window_bits) {
        if (typeof this._options.clientMaxWindowBits === "number") {
          B.client_max_window_bits = this._options.clientMaxWindowBits;
        }
      } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && B.client_max_window_bits > this._options.clientMaxWindowBits) {
        throw new Error("Unexpected or invalid parameter \"client_max_window_bits\"");
      }
      return B;
    }
    normalizeParams(A) {
      A.forEach(B => {
        Object.keys(B).forEach(Q => {
          let Z = B[Q];
          if (Z.length > 1) {
            throw new Error(`Parameter "${Q}" must have only a single value`);
          }
          Z = Z[0];
          if (Q === "client_max_window_bits") {
            if (Z !== true) {
              let G = +Z;
              if (!Number.isInteger(G) || G < 8 || G > 15) {
                throw new TypeError(`Invalid value for parameter "${Q}": ${Z}`);
              }
              Z = G;
            } else if (!this._isServer) {
              throw new TypeError(`Invalid value for parameter "${Q}": ${Z}`);
            }
          } else if (Q === "server_max_window_bits") {
            let G = +Z;
            if (!Number.isInteger(G) || G < 8 || G > 15) {
              throw new TypeError(`Invalid value for parameter "${Q}": ${Z}`);
            }
            Z = G;
          } else if (Q === "client_no_context_takeover" || Q === "server_no_context_takeover") {
            if (Z !== true) {
              throw new TypeError(`Invalid value for parameter "${Q}": ${Z}`);
            }
          } else {
            throw new Error(`Unknown parameter "${Q}"`);
          }
          B[Q] = Z;
        });
      });
      return A;
    }
    decompress(A, B, Q) {
      AR1.add(Z => {
        this._decompress(A, B, (G, Y) => {
          Z();
          Q(G, Y);
        });
      });
    }
    compress(A, B, Q) {
      AR1.add(Z => {
        this._compress(A, B, (G, Y) => {
          Z();
          Q(G, Y);
        });
      });
    }
    _decompress(A, B, Q) {
      let Z = this._isServer ? "client" : "server";
      if (!this._inflate) {
        let G = `${Z}_max_window_bits`;
        let Y = typeof this.params[G] !== "number" ? n81.Z_DEFAULT_WINDOWBITS : this.params[G];
        this._inflate = n81.createInflateRaw({
          ...this._options.zlibInflateOptions,
          windowBits: Y
        });
        this._inflate[BR1] = this;
        this._inflate[ZP] = 0;
        this._inflate[T_] = [];
        this._inflate.on("error", at4);
        this._inflate.on("data", NR2);
      }
      this._inflate[Ro] = Q;
      this._inflate.write(A);
      if (B) {
        this._inflate.write(it4);
      }
      this._inflate.flush(() => {
        let G = this._inflate[To];
        if (G) {
          this._inflate.close();
          this._inflate = null;
          Q(G);
          return;
        }
        let Y = $R2.concat(this._inflate[T_], this._inflate[ZP]);
        if (this._inflate._readableState.endEmitted) {
          this._inflate.close();
          this._inflate = null;
        } else {
          this._inflate[ZP] = 0;
          this._inflate[T_] = [];
          if (B && this.params[`${Z}_no_context_takeover`]) {
            this._inflate.reset();
          }
        }
        Q(null, Y);
      });
    }
    _compress(A, B, Q) {
      let Z = this._isServer ? "server" : "client";
      if (!this._deflate) {
        let G = `${Z}_max_window_bits`;
        let Y = typeof this.params[G] !== "number" ? n81.Z_DEFAULT_WINDOWBITS : this.params[G];
        this._deflate = n81.createDeflateRaw({
          ...this._options.zlibDeflateOptions,
          windowBits: Y
        });
        this._deflate[ZP] = 0;
        this._deflate[T_] = [];
        this._deflate.on("data", nt4);
      }
      this._deflate[Ro] = Q;
      this._deflate.write(A);
      this._deflate.flush(n81.Z_SYNC_FLUSH, () => {
        if (!this._deflate) {
          return;
        }
        let G = $R2.concat(this._deflate[T_], this._deflate[ZP]);
        if (B) {
          G = new pt4(G.buffer, G.byteOffset, G.length - 4);
        }
        this._deflate[Ro] = null;
        this._deflate[ZP] = 0;
        this._deflate[T_] = [];
        if (B && this.params[`${Z}_no_context_takeover`]) {
          this._deflate.reset();
        }
        Q(null, G);
      });
    }
  }
  LR2.exports = qR2;
  function nt4(A) {
    this[T_].push(A);
    this[ZP] += A.length;
  }
  function NR2(A) {
    this[ZP] += A.length;
    if (this[BR1]._maxPayload < 1 || this[ZP] <= this[BR1]._maxPayload) {
      this[T_].push(A);
      return;
    }
    this[To] = new RangeError("Max payload size exceeded");
    this[To].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
    this[To][wR2] = 1009;
    this.removeListener("data", NR2);
    this.reset();
  }
  function at4(A) {
    this[BR1]._inflate = null;
    if (this[To]) {
      this[Ro](this[To]);
      return;
    }
    A[wR2] = 1007;
    this[Ro](A);
  }
}
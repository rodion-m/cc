NLB => {
  Object.defineProperty(NLB, "__esModule", {
    value: true
  });
  NLB.CompressionFilterFactory = NLB.CompressionFilter = undefined;
  var jv1 = X1("zlib");
  var ULB = $q0();
  var T11 = d6();
  var cZ5 = wq0();
  var lZ5 = I3();
  var pZ5 = A => {
    return typeof A === "number" && typeof ULB.CompressionAlgorithms[A] === "string";
  };
  class KY1 {
    async writeMessage(A, B) {
      let Q = A;
      if (B) {
        Q = await this.compressMessage(Q);
      }
      let Z = Buffer.allocUnsafe(Q.length + 5);
      Z.writeUInt8(B ? 1 : 0, 0);
      Z.writeUInt32BE(Q.length, 1);
      Q.copy(Z, 5);
      return Z;
    }
    async readMessage(A) {
      let B = A.readUInt8(0) === 1;
      let Q = A.slice(5);
      if (B) {
        Q = await this.decompressMessage(Q);
      }
      return Q;
    }
  }
  class P11 extends KY1 {
    async compressMessage(A) {
      return A;
    }
    async writeMessage(A, B) {
      let Q = Buffer.allocUnsafe(A.length + 5);
      Q.writeUInt8(0, 0);
      Q.writeUInt32BE(A.length, 1);
      A.copy(Q, 5);
      return Q;
    }
    decompressMessage(A) {
      return Promise.reject(new Error("Received compressed message but \"grpc-encoding\" header was identity"));
    }
  }
  class ELB extends KY1 {
    constructor(A) {
      super();
      this.maxRecvMessageLength = A;
    }
    compressMessage(A) {
      return new Promise((B, Q) => {
        jv1.deflate(A, (Z, G) => {
          if (Z) {
            Q(Z);
          } else {
            B(G);
          }
        });
      });
    }
    decompressMessage(A) {
      return new Promise((B, Q) => {
        let Z = 0;
        let G = [];
        let Y = jv1.createInflate();
        Y.on("data", I => {
          G.push(I);
          Z += I.byteLength;
          if (this.maxRecvMessageLength !== -1 && Z > this.maxRecvMessageLength) {
            Y.destroy();
            Q({
              code: T11.Status.RESOURCE_EXHAUSTED,
              details: `Received message that decompresses to a size larger than ${this.maxRecvMessageLength}`
            });
          }
        });
        Y.on("end", () => {
          B(Buffer.concat(G));
        });
        Y.write(A);
        Y.end();
      });
    }
  }
  class $LB extends KY1 {
    constructor(A) {
      super();
      this.maxRecvMessageLength = A;
    }
    compressMessage(A) {
      return new Promise((B, Q) => {
        jv1.gzip(A, (Z, G) => {
          if (Z) {
            Q(Z);
          } else {
            B(G);
          }
        });
      });
    }
    decompressMessage(A) {
      return new Promise((B, Q) => {
        let Z = 0;
        let G = [];
        let Y = jv1.createGunzip();
        Y.on("data", I => {
          G.push(I);
          Z += I.byteLength;
          if (this.maxRecvMessageLength !== -1 && Z > this.maxRecvMessageLength) {
            Y.destroy();
            Q({
              code: T11.Status.RESOURCE_EXHAUSTED,
              details: `Received message that decompresses to a size larger than ${this.maxRecvMessageLength}`
            });
          }
        });
        Y.on("end", () => {
          B(Buffer.concat(G));
        });
        Y.write(A);
        Y.end();
      });
    }
  }
  class wLB extends KY1 {
    constructor(A) {
      super();
      this.compressionName = A;
    }
    compressMessage(A) {
      return Promise.reject(new Error(`Received message compressed with unsupported compression method ${this.compressionName}`));
    }
    decompressMessage(A) {
      return Promise.reject(new Error(`Compression method not supported: ${this.compressionName}`));
    }
  }
  function CLB(A, B) {
    switch (A) {
      case "identity":
        return new P11();
      case "deflate":
        return new ELB(B);
      case "gzip":
        return new $LB(B);
      default:
        return new wLB(A);
    }
  }
  class qq0 extends cZ5.BaseFilter {
    constructor(A, B) {
      var G;
      super();
      this.sharedFilterConfig = B;
      this.sendCompression = new P11();
      this.receiveCompression = new P11();
      this.currentCompressionAlgorithm = "identity";
      let Y = A["grpc.default_compression_algorithm"];
      this.maxReceiveMessageLength = A["grpc.max_receive_message_length"] ?? T11.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH;
      this.maxSendMessageLength = A["grpc.max_send_message_length"] ?? T11.DEFAULT_MAX_SEND_MESSAGE_LENGTH;
      if (Y !== undefined) {
        if (pZ5(Y)) {
          let I = ULB.CompressionAlgorithms[Y];
          let W = (G = B.serverSupportedEncodingHeader) === null || G === undefined ? undefined : G.split(",");
          if (!W || W.includes(I)) {
            this.currentCompressionAlgorithm = I;
            this.sendCompression = CLB(this.currentCompressionAlgorithm, -1);
          }
        } else {
          lZ5.log(T11.LogVerbosity.ERROR, `Invalid value provided for grpc.default_compression_algorithm option: ${Y}`);
        }
      }
    }
    async sendMetadata(A) {
      let B = await A;
      B.set("grpc-accept-encoding", "identity,deflate,gzip");
      B.set("accept-encoding", "identity");
      if (this.currentCompressionAlgorithm === "identity") {
        B.remove("grpc-encoding");
      } else {
        B.set("grpc-encoding", this.currentCompressionAlgorithm);
      }
      return B;
    }
    receiveMetadata(A) {
      let B = A.get("grpc-encoding");
      if (B.length > 0) {
        let Z = B[0];
        if (typeof Z === "string") {
          this.receiveCompression = CLB(Z, this.maxReceiveMessageLength);
        }
      }
      A.remove("grpc-encoding");
      let Q = A.get("grpc-accept-encoding")[0];
      if (Q) {
        this.sharedFilterConfig.serverSupportedEncodingHeader = Q;
        if (!Q.split(",").includes(this.currentCompressionAlgorithm)) {
          this.sendCompression = new P11();
          this.currentCompressionAlgorithm = "identity";
        }
      }
      A.remove("grpc-accept-encoding");
      return A;
    }
    async sendMessage(A) {
      let Q = await A;
      if (this.maxSendMessageLength !== -1 && Q.message.length > this.maxSendMessageLength) {
        throw {
          code: T11.Status.RESOURCE_EXHAUSTED,
          details: `Attempted to send message with a size larger than ${this.maxSendMessageLength}`
        };
      }
      let Z;
      if (this.sendCompression instanceof P11) {
        Z = false;
      } else {
        Z = ((Q.flags ?? 0) & 2) === 0;
      }
      return {
        message: await this.sendCompression.writeMessage(Q.message, Z),
        flags: Q.flags
      };
    }
    async receiveMessage(A) {
      return this.receiveCompression.readMessage(await A);
    }
  }
  NLB.CompressionFilter = qq0;
  class qLB {
    constructor(A, B) {
      this.options = B;
      this.sharedFilterConfig = {};
    }
    createFilter() {
      return new qq0(this.options, this.sharedFilterConfig);
    }
  }
  NLB.CompressionFilterFactory = qLB;
}
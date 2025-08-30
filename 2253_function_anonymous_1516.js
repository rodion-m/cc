(Mp8, Mu2) => {
  var {
    defineProperty: AS1,
    getOwnPropertyDescriptor: OI6,
    getOwnPropertyNames: RI6
  } = Object;
  var TI6 = Object.prototype.hasOwnProperty;
  var BS1 = (A, B) => AS1(A, "name", {
    value: B,
    configurable: true
  });
  var PI6 = (A, B) => {
    for (var Q in B) {
      AS1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var SI6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of RI6(B)) {
        if (!TI6.call(A, G) && G !== Q) {
          AS1(A, G, {
            get: () => B[G],
            enumerable: !(Z = OI6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var jI6 = A => SI6(AS1({}, "__esModule", {
    value: true
  }), A);
  var Nu2 = {};
  PI6(Nu2, {
    eventStreamPayloadHandlerProvider: () => xI6
  });
  Mu2.exports = jI6(Nu2);
  var yI6 = bX0();
  var eP1 = X1("stream");
  var kI6 = class extends eP1.Transform {
    static {
      BS1(this, "EventSigningStream");
    }
    priorSignature;
    messageSigner;
    eventStreamCodec;
    systemClockOffsetProvider;
    constructor(A) {
      super({
        autoDestroy: true,
        readableObjectMode: true,
        writableObjectMode: true,
        ...A
      });
      this.priorSignature = A.priorSignature;
      this.eventStreamCodec = A.eventStreamCodec;
      this.messageSigner = A.messageSigner;
      this.systemClockOffsetProvider = A.systemClockOffsetProvider;
    }
    async _transform(A, B, Q) {
      try {
        let Z = new Date(Date.now() + (await this.systemClockOffsetProvider()));
        let G = {
          ":date": {
            type: "timestamp",
            value: Z
          }
        };
        let Y = await this.messageSigner.sign({
          message: {
            body: A,
            headers: G
          },
          priorSignature: this.priorSignature
        }, {
          signingDate: Z
        });
        this.priorSignature = Y.signature;
        let I = this.eventStreamCodec.encode({
          headers: {
            ...G,
            ":chunk-signature": {
              type: "binary",
              value: Lu2(Y.signature)
            }
          },
          body: A
        });
        this.push(I);
        return Q();
      } catch (Z) {
        Q(Z);
      }
    }
  };
  function Lu2(A) {
    let B = Buffer.from(A, "hex");
    return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT);
  }
  BS1(Lu2, "getSignatureBinary");
  var _I6 = class {
    static {
      BS1(this, "EventStreamPayloadHandler");
    }
    messageSigner;
    eventStreamCodec;
    systemClockOffsetProvider;
    constructor(A) {
      this.messageSigner = A.messageSigner;
      this.eventStreamCodec = new yI6.EventStreamCodec(A.utf8Encoder, A.utf8Decoder);
      this.systemClockOffsetProvider = async () => A.systemClockOffset ?? 0;
    }
    async handle(A, B, Q = {}) {
      let Z = B.request;
      let {
        body: G,
        query: Y
      } = Z;
      if (!(G instanceof eP1.Readable)) {
        throw new Error("Eventstream payload must be a Readable stream.");
      }
      let I = G;
      Z.body = new eP1.PassThrough({
        objectMode: true
      });
      let J = Z.headers?.authorization?.match(/Signature=([\w]+)$/)?.[1] ?? Y?.["X-Amz-Signature"] ?? "";
      let X = new kI6({
        priorSignature: J,
        eventStreamCodec: this.eventStreamCodec,
        messageSigner: await this.messageSigner(),
        systemClockOffsetProvider: this.systemClockOffsetProvider
      });
      eP1.pipeline(I, X, Z.body, V => {
        if (V) {
          throw V;
        }
      });
      let F;
      try {
        F = await A(B);
      } catch (V) {
        Z.body.end();
        throw V;
      }
      return F;
    }
  };
  var xI6 = BS1(A => new _I6(A), "eventStreamPayloadHandlerProvider");
}
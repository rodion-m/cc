(Tp8, ju2) => {
  var {
    defineProperty: QS1,
    getOwnPropertyDescriptor: vI6,
    getOwnPropertyNames: bI6
  } = Object;
  var fI6 = Object.prototype.hasOwnProperty;
  var Ct = (A, B) => QS1(A, "name", {
    value: B,
    configurable: true
  });
  var hI6 = (A, B) => {
    for (var Q in B) {
      QS1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var gI6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of bI6(B)) {
        if (!fI6.call(A, G) && G !== Q) {
          QS1(A, G, {
            get: () => B[G],
            enumerable: !(Z = vI6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var uI6 = A => gI6(QS1({}, "__esModule", {
    value: true
  }), A);
  var Ru2 = {};
  hI6(Ru2, {
    EventStreamMarshaller: () => Su2,
    eventStreamSerdeProvider: () => mI6
  });
  ju2.exports = uI6(Ru2);
  var W31 = bX0();
  function Tu2(A) {
    let B = 0;
    let Q = 0;
    let Z = null;
    let G = null;
    let Y = Ct(W => {
      if (typeof W !== "number") {
        throw new Error("Attempted to allocate an event message where size was not a number: " + W);
      }
      B = W;
      Q = 4;
      Z = new Uint8Array(W);
      new DataView(Z.buffer).setUint32(0, W, false);
    }, "allocateMessage");
    let I = Ct(async function* () {
      let W = A[Symbol.asyncIterator]();
      while (true) {
        let {
          value: J,
          done: X
        } = await W.next();
        if (X) {
          if (!B) {
            return;
          } else if (B === Q) {
            yield Z;
          } else {
            throw new Error("Truncated event message received.");
          }
          return;
        }
        let F = J.length;
        let V = 0;
        while (V < F) {
          if (!Z) {
            let H = F - V;
            if (!G) {
              G = new Uint8Array(4);
            }
            let z = Math.min(4 - Q, H);
            G.set(J.slice(V, V + z), Q);
            Q += z;
            V += z;
            if (Q < 4) {
              break;
            }
            Y(new DataView(G.buffer).getUint32(0, false));
            G = null;
          }
          let K = Math.min(B - Q, F - V);
          Z.set(J.slice(V, V + K), Q);
          Q += K;
          V += K;
          if (B && B === Q) {
            yield Z;
            Z = null;
            B = 0;
            Q = 0;
          }
        }
      }
    }, "iterator");
    return {
      [Symbol.asyncIterator]: I
    };
  }
  Ct(Tu2, "getChunkedStream");
  function Pu2(A, B) {
    return async function (Q) {
      let {
        value: Z
      } = Q.headers[":message-type"];
      if (Z === "error") {
        let G = new Error(Q.headers[":error-message"].value || "UnknownError");
        G.name = Q.headers[":error-code"].value;
        throw G;
      } else if (Z === "exception") {
        let G = Q.headers[":exception-type"].value;
        let Y = {
          [G]: Q
        };
        let I = await A(Y);
        if (I.$unknown) {
          let W = new Error(B(Q.body));
          W.name = G;
          throw W;
        }
        throw I[G];
      } else if (Z === "event") {
        let G = {
          [Q.headers[":event-type"].value]: Q
        };
        let Y = await A(G);
        if (Y.$unknown) {
          return;
        }
        return Y;
      } else {
        throw Error(`Unrecognizable event type: ${Q.headers[":event-type"].value}`);
      }
    };
  }
  Ct(Pu2, "getMessageUnmarshaller");
  var Su2 = class {
    static {
      Ct(this, "EventStreamMarshaller");
    }
    constructor({
      utf8Encoder: A,
      utf8Decoder: B
    }) {
      this.eventStreamCodec = new W31.EventStreamCodec(A, B);
      this.utfEncoder = A;
    }
    deserialize(A, B) {
      let Q = Tu2(A);
      return new W31.SmithyMessageDecoderStream({
        messageStream: new W31.MessageDecoderStream({
          inputStream: Q,
          decoder: this.eventStreamCodec
        }),
        deserializer: Pu2(B, this.utfEncoder)
      });
    }
    serialize(A, B) {
      return new W31.MessageEncoderStream({
        messageStream: new W31.SmithyMessageEncoderStream({
          inputStream: A,
          serializer: B
        }),
        encoder: this.eventStreamCodec,
        includeEndFrame: true
      });
    }
  };
  var mI6 = Ct(A => new Su2(A), "eventStreamSerdeProvider");
}
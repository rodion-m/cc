(Tl8, Xb2) => {
  var {
    defineProperty: CP1,
    getOwnPropertyDescriptor: m86,
    getOwnPropertyNames: d86
  } = Object;
  var c86 = Object.prototype.hasOwnProperty;
  var Xt = (A, B) => CP1(A, "name", {
    value: B,
    configurable: true
  });
  var l86 = (A, B) => {
    for (var Q in B) {
      CP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var p86 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of d86(B)) {
        if (!c86.call(A, G) && G !== Q) {
          CP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = m86(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var i86 = A => p86(CP1({}, "__esModule", {
    value: true
  }), A);
  var Gb2 = {};
  l86(Gb2, {
    EventStreamMarshaller: () => Jb2,
    eventStreamSerdeProvider: () => n86
  });
  Xb2.exports = i86(Gb2);
  var e71 = Zb2();
  function Yb2(A) {
    let B = 0;
    let Q = 0;
    let Z = null;
    let G = null;
    let Y = Xt(W => {
      if (typeof W !== "number") {
        throw new Error("Attempted to allocate an event message where size was not a number: " + W);
      }
      B = W;
      Q = 4;
      Z = new Uint8Array(W);
      new DataView(Z.buffer).setUint32(0, W, false);
    }, "allocateMessage");
    let I = Xt(async function* () {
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
  Xt(Yb2, "getChunkedStream");
  function Ib2(A, B) {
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
  Xt(Ib2, "getMessageUnmarshaller");
  var Wb2 = class A {
    constructor({
      utf8Encoder: B,
      utf8Decoder: Q
    }) {
      this.eventStreamCodec = new e71.EventStreamCodec(B, Q);
      this.utfEncoder = B;
    }
    deserialize(B, Q) {
      let Z = Yb2(B);
      return new e71.SmithyMessageDecoderStream({
        messageStream: new e71.MessageDecoderStream({
          inputStream: Z,
          decoder: this.eventStreamCodec
        }),
        deserializer: Ib2(Q, this.utfEncoder)
      });
    }
    serialize(B, Q) {
      return new e71.MessageEncoderStream({
        messageStream: new e71.SmithyMessageEncoderStream({
          inputStream: B,
          serializer: Q
        }),
        encoder: this.eventStreamCodec,
        includeEndFrame: true
      });
    }
  };
  Xt(Wb2, "EventStreamMarshaller");
  var Jb2 = Wb2;
  var n86 = Xt(A => new Jb2(A), "eventStreamSerdeProvider");
}
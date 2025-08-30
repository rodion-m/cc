(Sp8, vu2) => {
  var {
    defineProperty: ZS1,
    getOwnPropertyDescriptor: dI6,
    getOwnPropertyNames: cI6
  } = Object;
  var lI6 = Object.prototype.hasOwnProperty;
  var fX0 = (A, B) => ZS1(A, "name", {
    value: B,
    configurable: true
  });
  var pI6 = (A, B) => {
    for (var Q in B) {
      ZS1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var iI6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of cI6(B)) {
        if (!lI6.call(A, G) && G !== Q) {
          ZS1(A, G, {
            get: () => B[G],
            enumerable: !(Z = dI6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var nI6 = A => iI6(ZS1({}, "__esModule", {
    value: true
  }), A);
  var ku2 = {};
  pI6(ku2, {
    EventStreamMarshaller: () => xu2,
    eventStreamSerdeProvider: () => rI6
  });
  vu2.exports = nI6(ku2);
  var aI6 = yu2();
  var sI6 = X1("stream");
  async function* _u2(A) {
    let B = false;
    let Q = false;
    let Z = new Array();
    A.on("error", G => {
      if (!B) {
        B = true;
      }
      if (G) {
        throw G;
      }
    });
    A.on("data", G => {
      Z.push(G);
    });
    A.on("end", () => {
      B = true;
    });
    while (!Q) {
      let G = await new Promise(Y => setTimeout(() => Y(Z.shift()), 0));
      if (G) {
        yield G;
      }
      Q = B && Z.length === 0;
    }
  }
  fX0(_u2, "readabletoIterable");
  var xu2 = class {
    static {
      fX0(this, "EventStreamMarshaller");
    }
    constructor({
      utf8Encoder: A,
      utf8Decoder: B
    }) {
      this.universalMarshaller = new aI6.EventStreamMarshaller({
        utf8Decoder: B,
        utf8Encoder: A
      });
    }
    deserialize(A, B) {
      let Q = typeof A[Symbol.asyncIterator] === "function" ? A : _u2(A);
      return this.universalMarshaller.deserialize(Q, B);
    }
    serialize(A, B) {
      return sI6.Readable.from(this.universalMarshaller.serialize(A, B));
    }
  };
  var rI6 = fX0(A => new xu2(A), "eventStreamSerdeProvider");
}
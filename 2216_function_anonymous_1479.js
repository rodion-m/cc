(Pl8, Db2) => {
  var {
    defineProperty: UP1,
    getOwnPropertyDescriptor: a86,
    getOwnPropertyNames: s86
  } = Object;
  var r86 = Object.prototype.hasOwnProperty;
  var aJ0 = (A, B) => UP1(A, "name", {
    value: B,
    configurable: true
  });
  var o86 = (A, B) => {
    for (var Q in B) {
      UP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var t86 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of s86(B)) {
        if (!r86.call(A, G) && G !== Q) {
          UP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = a86(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var e86 = A => t86(UP1({}, "__esModule", {
    value: true
  }), A);
  var Vb2 = {};
  o86(Vb2, {
    EventStreamMarshaller: () => zb2,
    eventStreamSerdeProvider: () => Q76
  });
  Db2.exports = e86(Vb2);
  var A76 = Fb2();
  var B76 = X1("stream");
  async function* Kb2(A) {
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
  aJ0(Kb2, "readabletoIterable");
  var Hb2 = class A {
    constructor({
      utf8Encoder: B,
      utf8Decoder: Q
    }) {
      this.universalMarshaller = new A76.EventStreamMarshaller({
        utf8Decoder: Q,
        utf8Encoder: B
      });
    }
    deserialize(B, Q) {
      let Z = typeof B[Symbol.asyncIterator] === "function" ? B : Kb2(B);
      return this.universalMarshaller.deserialize(Z, Q);
    }
    serialize(B, Q) {
      return B76.Readable.from(this.universalMarshaller.serialize(B, Q));
    }
  };
  aJ0(Hb2, "EventStreamMarshaller");
  var zb2 = Hb2;
  var Q76 = aJ0(A => new zb2(A), "eventStreamSerdeProvider");
}
(gV8, Z$A) => {
  var {
    defineProperty: LC1,
    getOwnPropertyDescriptor: JU9,
    getOwnPropertyNames: XU9
  } = Object;
  var FU9 = Object.prototype.hasOwnProperty;
  var VU9 = (A, B) => LC1(A, "name", {
    value: B,
    configurable: true
  });
  var KU9 = (A, B) => {
    for (var Q in B) {
      LC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var HU9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of XU9(B)) {
        if (!FU9.call(A, G) && G !== Q) {
          LC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = JU9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var zU9 = A => HU9(LC1({}, "__esModule", {
    value: true
  }), A);
  var Q$A = {};
  KU9(Q$A, {
    calculateBodyLength: () => DU9
  });
  Z$A.exports = zU9(Q$A);
  var B$A = typeof TextEncoder == "function" ? new TextEncoder() : null;
  var DU9 = VU9(A => {
    if (typeof A === "string") {
      if (B$A) {
        return B$A.encode(A).byteLength;
      }
      let B = A.length;
      for (let Q = B - 1; Q >= 0; Q--) {
        let Z = A.charCodeAt(Q);
        if (Z > 127 && Z <= 2047) {
          B++;
        } else if (Z > 2047 && Z <= 65535) {
          B += 2;
        }
        if (Z >= 56320 && Z <= 57343) {
          Q--;
        }
      }
      return B;
    } else if (typeof A.byteLength === "number") {
      return A.byteLength;
    } else if (typeof A.size === "number") {
      return A.size;
    }
    throw new Error(`Body Length computation failed for ${A}`);
  }, "calculateBodyLength");
}
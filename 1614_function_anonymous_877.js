bNA => {
  Object.defineProperty(bNA, "__esModule", {
    value: true
  });
  bNA.default = undefined;
  bNA.unsafeStringify = vNA;
  var FM9 = VM9(h91());
  function VM9(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  var kJ = [];
  for (let A = 0; A < 256; ++A) {
    kJ.push((A + 256).toString(16).slice(1));
  }
  function vNA(A, B = 0) {
    return kJ[A[B + 0]] + kJ[A[B + 1]] + kJ[A[B + 2]] + kJ[A[B + 3]] + "-" + kJ[A[B + 4]] + kJ[A[B + 5]] + "-" + kJ[A[B + 6]] + kJ[A[B + 7]] + "-" + kJ[A[B + 8]] + kJ[A[B + 9]] + "-" + kJ[A[B + 10]] + kJ[A[B + 11]] + kJ[A[B + 12]] + kJ[A[B + 13]] + kJ[A[B + 14]] + kJ[A[B + 15]];
  }
  function KM9(A, B = 0) {
    let Q = vNA(A, B);
    if (!FM9.default(Q)) {
      throw TypeError("Stringified UUID is invalid");
    }
    return Q;
  }
  var HM9 = KM9;
  bNA.default = HM9;
}
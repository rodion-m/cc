Tv0 => {
  Object.defineProperty(Tv0, "__esModule", {
    value: true
  });
  Tv0._isTypeMatch = Tv0._typeOf = undefined;
  function f9Q(A) {
    if (Array.isArray(A)) {
      return "array";
    } else {
      return typeof A;
    }
  }
  Tv0._typeOf = f9Q;
  function h9Q(A, B) {
    let Q = Z => Array.isArray(Z) ? "array" : typeof Z;
    return Q(A) === Q(B);
  }
  Tv0._isTypeMatch = h9Q;
}
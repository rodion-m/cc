Ek2 => {
  Object.defineProperty(Ek2, "__esModule", {
    value: true
  });
  Ek2.toUtf8 = Ek2.fromUtf8 = undefined;
  function V96(A) {
    return new TextEncoder().encode(A);
  }
  Ek2.fromUtf8 = V96;
  function K96(A) {
    return new TextDecoder("utf-8").decode(A);
  }
  Ek2.toUtf8 = K96;
}
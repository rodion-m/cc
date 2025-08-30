Pk2 => {
  Object.defineProperty(Pk2, "__esModule", {
    value: true
  });
  Pk2.isEmptyData = undefined;
  function w96(A) {
    if (typeof A === "string") {
      return A.length === 0;
    }
    return A.byteLength === 0;
  }
  Pk2.isEmptyData = w96;
}
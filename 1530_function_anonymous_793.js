nHA => {
  Object.defineProperty(nHA, "__esModule", {
    value: true
  });
  nHA.createChecksumStream = oX9;
  var aX9 = uy();
  var sX9 = po1();
  var rX9 = iHA();
  function oX9(A) {
    if (typeof ReadableStream === "function" && aX9.isReadableStream(A.source)) {
      return rX9.createChecksumStream(A);
    }
    return new sX9.ChecksumStream(A);
  }
}
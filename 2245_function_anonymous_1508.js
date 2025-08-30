tg2 => {
  Object.defineProperty(tg2, "__esModule", {
    value: true
  });
  tg2.convertToBuffer = undefined;
  var vY6 = og2();
  var bY6 = typeof Buffer !== "undefined" && Buffer.from ? function (A) {
    return Buffer.from(A, "utf8");
  } : vY6.fromUtf8;
  function fY6(A) {
    if (A instanceof Uint8Array) {
      return A;
    }
    if (typeof A === "string") {
      return bY6(A);
    }
    if (ArrayBuffer.isView(A)) {
      return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
    }
    return new Uint8Array(A);
  }
  tg2.convertToBuffer = fY6;
}
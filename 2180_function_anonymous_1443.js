Ok2 => {
  Object.defineProperty(Ok2, "__esModule", {
    value: true
  });
  Ok2.convertToBuffer = undefined;
  var U96 = $J0();
  var E96 = typeof Buffer !== "undefined" && Buffer.from ? function (A) {
    return Buffer.from(A, "utf8");
  } : U96.fromUtf8;
  function $96(A) {
    if (A instanceof Uint8Array) {
      return A;
    }
    if (typeof A === "string") {
      return E96(A);
    }
    if (ArrayBuffer.isView(A)) {
      return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
    }
    return new Uint8Array(A);
  }
  Ok2.convertToBuffer = $96;
}
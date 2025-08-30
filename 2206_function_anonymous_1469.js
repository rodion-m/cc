$v2 => {
  Object.defineProperty($v2, "__esModule", {
    value: true
  });
  $v2.convertToBuffer = undefined;
  var p56 = $J0();
  var i56 = typeof Buffer !== "undefined" && Buffer.from ? function (A) {
    return Buffer.from(A, "utf8");
  } : p56.fromUtf8;
  function n56(A) {
    if (A instanceof Uint8Array) {
      return A;
    }
    if (typeof A === "string") {
      return i56(A);
    }
    if (ArrayBuffer.isView(A)) {
      return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
    }
    return new Uint8Array(A);
  }
  $v2.convertToBuffer = n56;
}
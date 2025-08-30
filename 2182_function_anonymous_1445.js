yk2 => {
  Object.defineProperty(yk2, "__esModule", {
    value: true
  });
  yk2.numToUint8 = undefined;
  function q96(A) {
    return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255]);
  }
  yk2.numToUint8 = q96;
}
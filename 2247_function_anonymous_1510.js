Gu2 => {
  Object.defineProperty(Gu2, "__esModule", {
    value: true
  });
  Gu2.numToUint8 = undefined;
  function gY6(A) {
    return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255]);
  }
  Gu2.numToUint8 = gY6;
}
Ov2 => {
  Object.defineProperty(Ov2, "__esModule", {
    value: true
  });
  Ov2.numToUint8 = undefined;
  function s56(A) {
    return new Uint8Array([(A & 4278190080) >> 24, (A & 16711680) >> 16, (A & 65280) >> 8, A & 255]);
  }
  Ov2.numToUint8 = s56;
}
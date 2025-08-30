(Tn8, Bn2) => {
  function NV0(A) {
    var B = (A / 8 | 0) + (A % 8 === 0 ? 0 : 1);
    return B;
  }
  var AE6 = {
    ES256: NV0(256),
    ES384: NV0(384),
    ES512: NV0(521)
  };
  function BE6(A) {
    var B = AE6[A];
    if (B) {
      return B;
    }
    throw new Error("Unknown algorithm \"" + A + "\"");
  }
  Bn2.exports = BE6;
}
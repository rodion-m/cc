u8B => {
  Object.defineProperty(u8B, "__esModule", {
    value: true
  });
  u8B.getMapping = undefined;
  var pu6 = y8B();
  var iu6 = f8B();
  var nu6 = p_1();
  var h8B = -10;
  var g8B = 20;
  var au6 = Array.from({
    length: 31
  }, (A, B) => {
    if (B > 10) {
      return new iu6.LogarithmMapping(B - 10);
    }
    return new pu6.ExponentMapping(B - 10);
  });
  function su6(A) {
    if (A > g8B || A < h8B) {
      throw new nu6.MappingError(`expected scale >= ${h8B} && <= ${g8B}, got: ${A}`);
    }
    return au6[A + 10];
  }
  u8B.getMapping = su6;
}
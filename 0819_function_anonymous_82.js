zb0 => {
  Object.defineProperty(zb0, "__esModule", {
    value: true
  });
  zb0._typedJsonParse = undefined;
  var p4Q = vX();
  function i4Q(A, B, Q) {
    try {
      let Z = JSON.parse(A);
      if (Z && typeof Z === "object" && B in Z) {
        return Z;
      }
    } catch (Z) {}
    p4Q.Log.error(`Failed to parse ${Q}`);
    return null;
  }
  zb0._typedJsonParse = i4Q;
}
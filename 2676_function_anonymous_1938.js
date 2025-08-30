oUB => {
  Object.defineProperty(oUB, "__esModule", {
    value: true
  });
  oUB.validateAndNormalizeHeaders = undefined;
  var fQ5 = F9();
  function hQ5(A) {
    return () => {
      let B = {};
      Object.entries(A?.() ?? {}).forEach(([Q, Z]) => {
        if (typeof Z !== "undefined") {
          B[Q] = String(Z);
        } else {
          fQ5.diag.warn(`Header "${Q}" has invalid value (${Z}) and will be ignored`);
        }
      });
      return B;
    };
  }
  oUB.validateAndNormalizeHeaders = hQ5;
}
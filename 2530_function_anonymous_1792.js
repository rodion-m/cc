R7B => {
  Object.defineProperty(R7B, "__esModule", {
    value: true
  });
  R7B.getStringListFromEnv = R7B.getBooleanFromEnv = R7B.getStringFromEnv = R7B.getNumberFromEnv = undefined;
  var L7B = F9();
  var M7B = X1("util");
  function xm6(A) {
    let B = process.env[A];
    if (B == null || B.trim() === "") {
      return;
    }
    let Q = Number(B);
    if (isNaN(Q)) {
      L7B.diag.warn(`Unknown value ${M7B.inspect(B)} for ${A}, expected a number, using defaults`);
      return;
    }
    return Q;
  }
  R7B.getNumberFromEnv = xm6;
  function O7B(A) {
    let B = process.env[A];
    if (B == null || B.trim() === "") {
      return;
    }
    return B;
  }
  R7B.getStringFromEnv = O7B;
  function vm6(A) {
    let B = process.env[A]?.trim().toLowerCase();
    if (B == null || B === "") {
      return false;
    }
    if (B === "true") {
      return true;
    } else if (B === "false") {
      return false;
    } else {
      L7B.diag.warn(`Unknown value ${M7B.inspect(B)} for ${A}, expected 'true' or 'false', falling back to 'false' (default)`);
      return false;
    }
  }
  R7B.getBooleanFromEnv = vm6;
  function bm6(A) {
    return O7B(A)?.split(",").map(B => B.trim()).filter(B => B !== "");
  }
  R7B.getStringListFromEnv = bm6;
}
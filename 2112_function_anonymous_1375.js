(dy8, LM2) => {
  var Xr4 = IF();
  var NM2 = R81();
  var {
    ANY: Fr4
  } = NM2;
  var Vr4 = wU();
  var Kr4 = qo();
  var wM2 = L81();
  var qM2 = GO1();
  var Hr4 = YO1();
  var zr4 = M81();
  var Dr4 = (A, B, Q, Z) => {
    A = new Xr4(A, Z);
    B = new Vr4(B, Z);
    let G;
    let Y;
    let I;
    let W;
    let J;
    switch (Q) {
      case ">":
        G = wM2;
        Y = Hr4;
        I = qM2;
        W = ">";
        J = ">=";
        break;
      case "<":
        G = qM2;
        Y = zr4;
        I = wM2;
        W = "<";
        J = "<=";
        break;
      default:
        throw new TypeError("Must provide a hilo val of \"<\" or \">\"");
    }
    if (Kr4(A, B, Z)) {
      return false;
    }
    for (let X = 0; X < B.set.length; ++X) {
      let F = B.set[X];
      let V = null;
      let K = null;
      F.forEach(H => {
        if (H.semver === Fr4) {
          H = new NM2(">=0.0.0");
        }
        V = V || H;
        K = K || H;
        if (G(H.semver, V.semver, Z)) {
          V = H;
        } else if (I(H.semver, K.semver, Z)) {
          K = H;
        }
      });
      if (V.operator === W || V.operator === J) {
        return false;
      }
      if ((!K.operator || K.operator === W) && Y(A, K.semver)) {
        return false;
      } else if (K.operator === J && I(A, K.semver)) {
        return false;
      }
    }
    return true;
  };
  LM2.exports = Dr4;
}
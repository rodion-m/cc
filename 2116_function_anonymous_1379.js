(iy8, yM2) => {
  var qr4 = qo();
  var Nr4 = $U();
  yM2.exports = (A, B, Q) => {
    let Z = [];
    let G = null;
    let Y = null;
    let I = A.sort((F, V) => Nr4(F, V, Q));
    for (let F of I) {
      if (qr4(F, B, Q)) {
        Y = F;
        if (!G) {
          G = F;
        }
      } else {
        if (Y) {
          Z.push([G, Y]);
        }
        Y = null;
        G = null;
      }
    }
    if (G) {
      Z.push([G, null]);
    }
    let W = [];
    for (let [F, V] of Z) {
      if (F === V) {
        W.push(F);
      } else if (!V && F === I[0]) {
        W.push("*");
      } else if (!V) {
        W.push(`>=${F}`);
      } else if (F === I[0]) {
        W.push(`<=${V}`);
      } else {
        W.push(`${F} - ${V}`);
      }
    }
    let J = W.join(" || ");
    let X = typeof B.raw === "string" ? B.raw : String(B);
    if (J.length < X.length) {
      return J;
    } else {
      return B;
    }
  };
}
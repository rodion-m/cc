cwB => {
  var $w0 = cwB;
  var dwB = $w0.isAbsolute = function A(B) {
    return /^(?:\/|\w+:)/.test(B);
  };
  var Ew0 = $w0.normalize = function A(B) {
    B = B.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
    var Q = B.split("/");
    var Z = dwB(B);
    var G = "";
    if (Z) {
      G = Q.shift() + "/";
    }
    for (var Y = 0; Y < Q.length;) {
      if (Q[Y] === "..") {
        if (Y > 0 && Q[Y - 1] !== "..") {
          Q.splice(--Y, 2);
        } else if (Z) {
          Q.splice(Y, 1);
        } else {
          ++Y;
        }
      } else if (Q[Y] === ".") {
        Q.splice(Y, 1);
      } else {
        ++Y;
      }
    }
    return G + Q.join("/");
  };
  $w0.resolve = function A(B, Q, Z) {
    if (!Z) {
      Q = Ew0(Q);
    }
    if (dwB(Q)) {
      return Q;
    }
    if (!Z) {
      B = Ew0(B);
    }
    if ((B = B.replace(/(?:\/|^)[^/]+$/, "")).length) {
      return Ew0(B + "/" + Q);
    } else {
      return Q;
    }
  };
}
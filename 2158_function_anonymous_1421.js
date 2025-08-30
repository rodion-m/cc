(yf8, NS2) => {
  var J71 = EW0();
  var X71 = $S2();
  var wS2 = Object.hasOwnProperty;
  var qS2 = Object.create(null);
  for (W71 in J71) {
    if (wS2.call(J71, W71)) {
      qS2[J71[W71]] = W71;
    }
  }
  var W71;
  var cz = NS2.exports = {
    to: {},
    get: {}
  };
  cz.get = function (A) {
    var B = A.substring(0, 3).toLowerCase();
    var Q;
    var Z;
    switch (B) {
      case "hsl":
        Q = cz.get.hsl(A);
        Z = "hsl";
        break;
      case "hwb":
        Q = cz.get.hwb(A);
        Z = "hwb";
        break;
      default:
        Q = cz.get.rgb(A);
        Z = "rgb";
        break;
    }
    if (!Q) {
      return null;
    }
    return {
      model: Z,
      value: Q
    };
  };
  cz.get.rgb = function (A) {
    if (!A) {
      return null;
    }
    var B = /^#([a-f0-9]{3,4})$/i;
    var Q = /^#([a-f0-9]{6})([a-f0-9]{2})?$/i;
    var Z = /^rgba?\(\s*([+-]?\d+)(?=[\s,])\s*(?:,\s*)?([+-]?\d+)(?=[\s,])\s*(?:,\s*)?([+-]?\d+)\s*(?:[,|\/]\s*([+-]?[\d\.]+)(%?)\s*)?\)$/;
    var G = /^rgba?\(\s*([+-]?[\d\.]+)\%\s*,?\s*([+-]?[\d\.]+)\%\s*,?\s*([+-]?[\d\.]+)\%\s*(?:[,|\/]\s*([+-]?[\d\.]+)(%?)\s*)?\)$/;
    var Y = /^(\w+)$/;
    var I = [0, 0, 0, 1];
    var W;
    var J;
    var X;
    if (W = A.match(Q)) {
      X = W[2];
      W = W[1];
      for (J = 0; J < 3; J++) {
        var F = J * 2;
        I[J] = parseInt(W.slice(F, F + 2), 16);
      }
      if (X) {
        I[3] = parseInt(X, 16) / 255;
      }
    } else if (W = A.match(B)) {
      W = W[1];
      X = W[3];
      for (J = 0; J < 3; J++) {
        I[J] = parseInt(W[J] + W[J], 16);
      }
      if (X) {
        I[3] = parseInt(X + X, 16) / 255;
      }
    } else if (W = A.match(Z)) {
      for (J = 0; J < 3; J++) {
        I[J] = parseInt(W[J + 1], 0);
      }
      if (W[4]) {
        if (W[5]) {
          I[3] = parseFloat(W[4]) * 0.01;
        } else {
          I[3] = parseFloat(W[4]);
        }
      }
    } else if (W = A.match(G)) {
      for (J = 0; J < 3; J++) {
        I[J] = Math.round(parseFloat(W[J + 1]) * 2.55);
      }
      if (W[4]) {
        if (W[5]) {
          I[3] = parseFloat(W[4]) * 0.01;
        } else {
          I[3] = parseFloat(W[4]);
        }
      }
    } else if (W = A.match(Y)) {
      if (W[1] === "transparent") {
        return [0, 0, 0, 0];
      }
      if (!wS2.call(J71, W[1])) {
        return null;
      }
      I = J71[W[1]];
      I[3] = 1;
      return I;
    } else {
      return null;
    }
    for (J = 0; J < 3; J++) {
      I[J] = f_(I[J], 0, 255);
    }
    I[3] = f_(I[3], 0, 1);
    return I;
  };
  cz.get.hsl = function (A) {
    if (!A) {
      return null;
    }
    var B = /^hsla?\(\s*([+-]?(?:\d{0,3}\.)?\d+)(?:deg)?\s*,?\s*([+-]?[\d\.]+)%\s*,?\s*([+-]?[\d\.]+)%\s*(?:[,|\/]\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:[eE][+-]?\d+)?)\s*)?\)$/;
    var Q = A.match(B);
    if (Q) {
      var Z = parseFloat(Q[4]);
      var G = (parseFloat(Q[1]) % 360 + 360) % 360;
      var Y = f_(parseFloat(Q[2]), 0, 100);
      var I = f_(parseFloat(Q[3]), 0, 100);
      var W = f_(isNaN(Z) ? 1 : Z, 0, 1);
      return [G, Y, I, W];
    }
    return null;
  };
  cz.get.hwb = function (A) {
    if (!A) {
      return null;
    }
    var B = /^hwb\(\s*([+-]?\d{0,3}(?:\.\d+)?)(?:deg)?\s*,\s*([+-]?[\d\.]+)%\s*,\s*([+-]?[\d\.]+)%\s*(?:,\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:[eE][+-]?\d+)?)\s*)?\)$/;
    var Q = A.match(B);
    if (Q) {
      var Z = parseFloat(Q[4]);
      var G = (parseFloat(Q[1]) % 360 + 360) % 360;
      var Y = f_(parseFloat(Q[2]), 0, 100);
      var I = f_(parseFloat(Q[3]), 0, 100);
      var W = f_(isNaN(Z) ? 1 : Z, 0, 1);
      return [G, Y, I, W];
    }
    return null;
  };
  cz.to.hex = function () {
    var A = X71(arguments);
    return "#" + mR1(A[0]) + mR1(A[1]) + mR1(A[2]) + (A[3] < 1 ? mR1(Math.round(A[3] * 255)) : "");
  };
  cz.to.rgb = function () {
    var A = X71(arguments);
    if (A.length < 4 || A[3] === 1) {
      return "rgb(" + Math.round(A[0]) + ", " + Math.round(A[1]) + ", " + Math.round(A[2]) + ")";
    } else {
      return "rgba(" + Math.round(A[0]) + ", " + Math.round(A[1]) + ", " + Math.round(A[2]) + ", " + A[3] + ")";
    }
  };
  cz.to.rgb.percent = function () {
    var A = X71(arguments);
    var B = Math.round(A[0] / 255 * 100);
    var Q = Math.round(A[1] / 255 * 100);
    var Z = Math.round(A[2] / 255 * 100);
    if (A.length < 4 || A[3] === 1) {
      return "rgb(" + B + "%, " + Q + "%, " + Z + "%)";
    } else {
      return "rgba(" + B + "%, " + Q + "%, " + Z + "%, " + A[3] + ")";
    }
  };
  cz.to.hsl = function () {
    var A = X71(arguments);
    if (A.length < 4 || A[3] === 1) {
      return "hsl(" + A[0] + ", " + A[1] + "%, " + A[2] + "%)";
    } else {
      return "hsla(" + A[0] + ", " + A[1] + "%, " + A[2] + "%, " + A[3] + ")";
    }
  };
  cz.to.hwb = function () {
    var A = X71(arguments);
    var B = "";
    if (A.length >= 4 && A[3] !== 1) {
      B = ", " + A[3];
    }
    return "hwb(" + A[0] + ", " + A[1] + "%, " + A[2] + "%" + B + ")";
  };
  cz.to.keyword = function (A) {
    return qS2[A.slice(0, 3)];
  };
  function f_(A, B, Q) {
    return Math.min(Math.max(B, A), Q);
  }
  function mR1(A) {
    var B = Math.round(A).toString(16).toUpperCase();
    if (B.length < 2) {
      return "0" + B;
    } else {
      return B;
    }
  }
}
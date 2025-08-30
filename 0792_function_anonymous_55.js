(mc5, qx0) => {
  var Zl = 1000;
  var Gl = Zl * 60;
  var Yl = Gl * 60;
  var Bf = Yl * 24;
  var sBQ = Bf * 7;
  var rBQ = Bf * 365.25;
  qx0.exports = function (A, B) {
    B = B || {};
    var Q = typeof A;
    if (Q === "string" && A.length > 0) {
      return oBQ(A);
    } else if (Q === "number" && isFinite(A)) {
      if (B.long) {
        return eBQ(A);
      } else {
        return tBQ(A);
      }
    }
    throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(A));
  };
  function oBQ(A) {
    A = String(A);
    if (A.length > 100) {
      return;
    }
    var B = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(A);
    if (!B) {
      return;
    }
    var Q = parseFloat(B[1]);
    var Z = (B[2] || "ms").toLowerCase();
    switch (Z) {
      case "years":
      case "year":
      case "yrs":
      case "yr":
      case "y":
        return Q * rBQ;
      case "weeks":
      case "week":
      case "w":
        return Q * sBQ;
      case "days":
      case "day":
      case "d":
        return Q * Bf;
      case "hours":
      case "hour":
      case "hrs":
      case "hr":
      case "h":
        return Q * Yl;
      case "minutes":
      case "minute":
      case "mins":
      case "min":
      case "m":
        return Q * Gl;
      case "seconds":
      case "second":
      case "secs":
      case "sec":
      case "s":
        return Q * Zl;
      case "milliseconds":
      case "millisecond":
      case "msecs":
      case "msec":
      case "ms":
        return Q;
      default:
        return;
    }
  }
  function tBQ(A) {
    var B = Math.abs(A);
    if (B >= Bf) {
      return Math.round(A / Bf) + "d";
    }
    if (B >= Yl) {
      return Math.round(A / Yl) + "h";
    }
    if (B >= Gl) {
      return Math.round(A / Gl) + "m";
    }
    if (B >= Zl) {
      return Math.round(A / Zl) + "s";
    }
    return A + "ms";
  }
  function eBQ(A) {
    var B = Math.abs(A);
    if (B >= Bf) {
      return qX1(A, B, Bf, "day");
    }
    if (B >= Yl) {
      return qX1(A, B, Yl, "hour");
    }
    if (B >= Gl) {
      return qX1(A, B, Gl, "minute");
    }
    if (B >= Zl) {
      return qX1(A, B, Zl, "second");
    }
    return A + " ms";
  }
  function qX1(A, B, Q, Z) {
    var G = B >= Q * 1.5;
    return Math.round(A / Q) + " " + Z + (G ? "s" : "");
  }
}
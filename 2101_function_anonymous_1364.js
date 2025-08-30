(yy8, nL2) => {
  var Es4 = xY0();
  var $s4 = vY0();
  var ws4 = L81();
  var qs4 = M81();
  var Ns4 = GO1();
  var Ls4 = YO1();
  var Ms4 = (A, B, Q, Z) => {
    switch (B) {
      case "===":
        if (typeof A === "object") {
          A = A.version;
        }
        if (typeof Q === "object") {
          Q = Q.version;
        }
        return A === Q;
      case "!==":
        if (typeof A === "object") {
          A = A.version;
        }
        if (typeof Q === "object") {
          Q = Q.version;
        }
        return A !== Q;
      case "":
      case "=":
      case "==":
        return Es4(A, Q, Z);
      case "!=":
        return $s4(A, Q, Z);
      case ">":
        return ws4(A, Q, Z);
      case ">=":
        return qs4(A, Q, Z);
      case "<":
        return Ns4(A, Q, Z);
      case "<=":
        return Ls4(A, Q, Z);
      default:
        throw new TypeError(`Invalid operator: ${B}`);
    }
  };
  nL2.exports = Ms4;
}
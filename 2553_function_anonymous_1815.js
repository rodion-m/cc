FFB => {
  Object.defineProperty(FFB, "__esModule", {
    value: true
  });
  FFB.isPlainObject = undefined;
  var we6 = "[object Object]";
  var qe6 = "[object Null]";
  var Ne6 = "[object Undefined]";
  var Le6 = Function.prototype;
  var IFB = Le6.toString;
  var Me6 = IFB.call(Object);
  var Oe6 = Object.getPrototypeOf;
  var WFB = Object.prototype;
  var JFB = WFB.hasOwnProperty;
  var Rm = Symbol ? Symbol.toStringTag : undefined;
  var XFB = WFB.toString;
  function Re6(A) {
    if (!Te6(A) || Pe6(A) !== we6) {
      return false;
    }
    let B = Oe6(A);
    if (B === null) {
      return true;
    }
    let Q = JFB.call(B, "constructor") && B.constructor;
    return typeof Q == "function" && Q instanceof Q && IFB.call(Q) === Me6;
  }
  FFB.isPlainObject = Re6;
  function Te6(A) {
    return A != null && typeof A == "object";
  }
  function Pe6(A) {
    if (A == null) {
      if (A === undefined) {
        return Ne6;
      } else {
        return qe6;
      }
    }
    if (Rm && Rm in Object(A)) {
      return Se6(A);
    } else {
      return je6(A);
    }
  }
  function Se6(A) {
    let B = JFB.call(A, Rm);
    let Q = A[Rm];
    let Z = false;
    try {
      A[Rm] = undefined;
      Z = true;
    } catch (Y) {}
    let G = XFB.call(A);
    if (Z) {
      if (B) {
        A[Rm] = Q;
      } else {
        delete A[Rm];
      }
    }
    return G;
  }
  function je6(A) {
    return XFB.call(A);
  }
}
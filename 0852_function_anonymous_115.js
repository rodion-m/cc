Ih0 => {
  Object.defineProperty(Ih0, "__esModule", {
    value: true
  });
  var KF1 = rD();
  function z8Q(A, B = 0) {
    if (typeof A !== "string" || B === 0) {
      return A;
    }
    if (A.length <= B) {
      return A;
    } else {
      return `${A.slice(0, B)}...`;
    }
  }
  function D8Q(A, B) {
    let Q = A;
    let Z = Q.length;
    if (Z <= 150) {
      return Q;
    }
    if (B > Z) {
      B = Z;
    }
    let G = Math.max(B - 60, 0);
    if (G < 5) {
      G = 0;
    }
    let Y = Math.min(G + 140, Z);
    if (Y > Z - 5) {
      Y = Z;
    }
    if (Y === Z) {
      G = Math.max(Y - 140, 0);
    }
    Q = Q.slice(G, Y);
    if (G > 0) {
      Q = `'{snip} ${Q}`;
    }
    if (Y < Z) {
      Q += " {snip}";
    }
    return Q;
  }
  function C8Q(A, B) {
    if (!Array.isArray(A)) {
      return "";
    }
    let Q = [];
    for (let Z = 0; Z < A.length; Z++) {
      let G = A[Z];
      try {
        if (KF1.isVueViewModel(G)) {
          Q.push("[VueViewModel]");
        } else {
          Q.push(String(G));
        }
      } catch (Y) {
        Q.push("[value cannot be serialized]");
      }
    }
    return Q.join(B);
  }
  function Yh0(A, B, Q = false) {
    if (!KF1.isString(A)) {
      return false;
    }
    if (KF1.isRegExp(B)) {
      return B.test(A);
    }
    if (KF1.isString(B)) {
      if (Q) {
        return A === B;
      } else {
        return A.includes(B);
      }
    }
    return false;
  }
  function U8Q(A, B = [], Q = false) {
    return B.some(Z => Yh0(A, Z, Q));
  }
  Ih0.isMatchingPattern = Yh0;
  Ih0.safeJoin = C8Q;
  Ih0.snipLine = D8Q;
  Ih0.stringMatchesSomePattern = U8Q;
  Ih0.truncate = z8Q;
}
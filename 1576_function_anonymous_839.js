HE9 => {
  var XE9 = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040";
  var M$A = "[:A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][" + XE9 + "]*";
  var FE9 = new RegExp("^" + M$A + "$");
  function VE9(A, B) {
    let Q = [];
    let Z = B.exec(A);
    while (Z) {
      let G = [];
      G.startIndex = B.lastIndex - Z[0].length;
      let Y = Z.length;
      for (let I = 0; I < Y; I++) {
        G.push(Z[I]);
      }
      Q.push(G);
      Z = B.exec(A);
    }
    return Q;
  }
  function KE9(A) {
    let B = FE9.exec(A);
    return B !== null && typeof B !== "undefined";
  }
  HE9.isExist = function (A) {
    return typeof A !== "undefined";
  };
  HE9.isEmptyObject = function (A) {
    return Object.keys(A).length === 0;
  };
  HE9.merge = function (A, B, Q) {
    if (B) {
      let Z = Object.keys(B);
      let G = Z.length;
      for (let Y = 0; Y < G; Y++) {
        if (Q === "strict") {
          A[Z[Y]] = [B[Z[Y]]];
        } else {
          A[Z[Y]] = B[Z[Y]];
        }
      }
    }
  };
  HE9.getValue = function (A) {
    if (HE9.isExist(A)) {
      return A;
    } else {
      return "";
    }
  };
  HE9.isName = KE9;
  HE9.getAllMatches = VE9;
  HE9.nameRegexp = M$A;
}
nC5 => {
  var {
    DOMParser: lC5
  } = A_B();
  nC5.parse = iC5;
  var Nf1 = 3;
  var B_B = 4;
  var pC5 = 8;
  function cM0(A) {
    return A.nodeType === Nf1 || A.nodeType === pC5 || A.nodeType === B_B;
  }
  function CS(A) {
    if (!A.childNodes || A.childNodes.length === 0) {
      return true;
    } else {
      return false;
    }
  }
  function qd(A, B) {
    if (!A) {
      throw new Error(B);
    }
  }
  function iC5(A) {
    var B = new lC5().parseFromString(A);
    qd(B.documentElement.nodeName === "plist", "malformed document. First element should be <plist>");
    var Q = M01(B.documentElement);
    if (Q.length == 1) {
      Q = Q[0];
    }
    return Q;
  }
  function M01(A) {
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J;
    if (!A) {
      return null;
    }
    if (A.nodeName === "plist") {
      Y = [];
      if (CS(A)) {
        return Y;
      }
      for (B = 0; B < A.childNodes.length; B++) {
        if (!cM0(A.childNodes[B])) {
          Y.push(M01(A.childNodes[B]));
        }
      }
      return Y;
    } else if (A.nodeName === "dict") {
      Q = {};
      Z = null;
      W = 0;
      if (CS(A)) {
        return Q;
      }
      for (B = 0; B < A.childNodes.length; B++) {
        if (cM0(A.childNodes[B])) {
          continue;
        }
        if (W % 2 === 0) {
          qd(A.childNodes[B].nodeName === "key", "Missing key while parsing <dict/>.");
          Z = M01(A.childNodes[B]);
        } else {
          qd(A.childNodes[B].nodeName !== "key", "Unexpected key \"" + M01(A.childNodes[B]) + "\" while parsing <dict/>.");
          Q[Z] = M01(A.childNodes[B]);
        }
        W += 1;
      }
      if (W % 2 === 1) {
        Q[Z] = "";
      }
      return Q;
    } else if (A.nodeName === "array") {
      Y = [];
      if (CS(A)) {
        return Y;
      }
      for (B = 0; B < A.childNodes.length; B++) {
        if (!cM0(A.childNodes[B])) {
          I = M01(A.childNodes[B]);
          if (I != null) {
            Y.push(I);
          }
        }
      }
      return Y;
    } else if (A.nodeName === "#text") ;else if (A.nodeName === "key") {
      if (CS(A)) {
        return "";
      }
      qd(A.childNodes[0].nodeValue !== "__proto__", "__proto__ keys can lead to prototype pollution. More details on CVE-2022-22912");
      return A.childNodes[0].nodeValue;
    } else if (A.nodeName === "string") {
      I = "";
      if (CS(A)) {
        return I;
      }
      for (B = 0; B < A.childNodes.length; B++) {
        var J = A.childNodes[B].nodeType;
        if (J === Nf1 || J === B_B) {
          I += A.childNodes[B].nodeValue;
        }
      }
      return I;
    } else if (A.nodeName === "integer") {
      qd(!CS(A), "Cannot parse \"\" as integer.");
      return parseInt(A.childNodes[0].nodeValue, 10);
    } else if (A.nodeName === "real") {
      qd(!CS(A), "Cannot parse \"\" as real.");
      I = "";
      for (B = 0; B < A.childNodes.length; B++) {
        if (A.childNodes[B].nodeType === Nf1) {
          I += A.childNodes[B].nodeValue;
        }
      }
      return parseFloat(I);
    } else if (A.nodeName === "data") {
      I = "";
      if (CS(A)) {
        return Buffer.from(I, "base64");
      }
      for (B = 0; B < A.childNodes.length; B++) {
        if (A.childNodes[B].nodeType === Nf1) {
          I += A.childNodes[B].nodeValue.replace(/\s+/g, "");
        }
      }
      return Buffer.from(I, "base64");
    } else if (A.nodeName === "date") {
      qd(!CS(A), "Cannot parse \"\" as Date.");
      return new Date(A.childNodes[0].nodeValue);
    } else if (A.nodeName === "null") {
      return null;
    } else if (A.nodeName === "true") {
      return true;
    } else if (A.nodeName === "false") {
      return false;
    } else {
      throw new Error("Invalid PLIST tag " + A.nodeName);
    }
  }
}
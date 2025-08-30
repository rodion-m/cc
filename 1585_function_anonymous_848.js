(YK8, o$A) => {
  function $$9(A, B) {
    let Q = "";
    if (B.format && B.indentBy.length > 0) {
      Q = `
`;
    }
    return s$A(A, B, "", Q);
  }
  function s$A(A, B, Q, Z) {
    let G = "";
    let Y = false;
    for (let I = 0; I < A.length; I++) {
      let W = A[I];
      let J = w$9(W);
      if (J === undefined) {
        continue;
      }
      let X = "";
      if (Q.length === 0) {
        X = J;
      } else {
        X = `${Q}.${J}`;
      }
      if (J === B.textNodeName) {
        let z = W[J];
        if (!q$9(X, B)) {
          z = B.tagValueProcessor(J, z);
          z = r$A(z, B);
        }
        if (Y) {
          G += Z;
        }
        G += z;
        Y = false;
        continue;
      } else if (J === B.cdataPropName) {
        if (Y) {
          G += Z;
        }
        G += `<![CDATA[${W[J][0][B.textNodeName]}]]>`;
        Y = false;
        continue;
      } else if (J === B.commentPropName) {
        G += `${Z}<!--${W[J][0][B.textNodeName]}-->`;
        Y = true;
        continue;
      } else if (J[0] === "?") {
        let z = a$A(W[":@"], B);
        let D = J === "?xml" ? "" : Z;
        let C = W[J][0][B.textNodeName];
        C = C.length !== 0 ? " " + C : "";
        G += `${D}<${J}${C}${z}?>`;
        Y = true;
        continue;
      }
      let F = Z;
      if (F !== "") {
        F += B.indentBy;
      }
      let V = a$A(W[":@"], B);
      let K = `${Z}<${J}${V}`;
      let H = s$A(W[J], B, X, F);
      if (B.unpairedTags.indexOf(J) !== -1) {
        if (B.suppressUnpairedNode) {
          G += K + ">";
        } else {
          G += K + "/>";
        }
      } else if ((!H || H.length === 0) && B.suppressEmptyNode) {
        G += K + "/>";
      } else if (H && H.endsWith(">")) {
        G += `${K}>${H}${Z}</${J}>`;
      } else {
        G += K + ">";
        if (H && Z !== "" && (H.includes("/>") || H.includes("</"))) {
          G += Z + B.indentBy + H + Z;
        } else {
          G += H;
        }
        G += `</${J}>`;
      }
      Y = true;
    }
    return G;
  }
  function w$9(A) {
    let B = Object.keys(A);
    for (let Q = 0; Q < B.length; Q++) {
      let Z = B[Q];
      if (!A.hasOwnProperty(Z)) {
        continue;
      }
      if (Z !== ":@") {
        return Z;
      }
    }
  }
  function a$A(A, B) {
    let Q = "";
    if (A && !B.ignoreAttributes) {
      for (let Z in A) {
        if (!A.hasOwnProperty(Z)) {
          continue;
        }
        let G = B.attributeValueProcessor(Z, A[Z]);
        G = r$A(G, B);
        if (G === true && B.suppressBooleanAttributes) {
          Q += ` ${Z.substr(B.attributeNamePrefix.length)}`;
        } else {
          Q += ` ${Z.substr(B.attributeNamePrefix.length)}="${G}"`;
        }
      }
    }
    return Q;
  }
  function q$9(A, B) {
    A = A.substr(0, A.length - B.textNodeName.length - 1);
    let Q = A.substr(A.lastIndexOf(".") + 1);
    for (let Z in B.stopNodes) {
      if (B.stopNodes[Z] === A || B.stopNodes[Z] === "*." + Q) {
        return true;
      }
    }
    return false;
  }
  function r$A(A, B) {
    if (A && A.length > 0 && B.processEntities) {
      for (let Q = 0; Q < B.entities.length; Q++) {
        let Z = B.entities[Q];
        A = A.replace(Z.regex, Z.val);
      }
    }
    return A;
  }
  o$A.exports = $$9;
}
(QK8, m$A) => {
  var g$A = TC1();
  var S91 = x$A();
  var sE9 = b$A();
  var rE9 = h$A();
  class u$A {
    constructor(A) {
      this.options = A;
      this.currentNode = null;
      this.tagsNodeStack = [];
      this.docTypeEntities = {};
      this.lastEntities = {
        apos: {
          regex: /&(apos|#39|#x27);/g,
          val: "'"
        },
        gt: {
          regex: /&(gt|#62|#x3E);/g,
          val: ">"
        },
        lt: {
          regex: /&(lt|#60|#x3C);/g,
          val: "<"
        },
        quot: {
          regex: /&(quot|#34|#x22);/g,
          val: "\""
        }
      };
      this.ampEntity = {
        regex: /&(amp|#38|#x26);/g,
        val: "&"
      };
      this.htmlEntities = {
        space: {
          regex: /&(nbsp|#160);/g,
          val: " "
        },
        cent: {
          regex: /&(cent|#162);/g,
          val: "¢"
        },
        pound: {
          regex: /&(pound|#163);/g,
          val: "£"
        },
        yen: {
          regex: /&(yen|#165);/g,
          val: "¥"
        },
        euro: {
          regex: /&(euro|#8364);/g,
          val: "€"
        },
        copyright: {
          regex: /&(copy|#169);/g,
          val: "©"
        },
        reg: {
          regex: /&(reg|#174);/g,
          val: "®"
        },
        inr: {
          regex: /&(inr|#8377);/g,
          val: "₹"
        },
        num_dec: {
          regex: /&#([0-9]{1,7});/g,
          val: (B, Q) => String.fromCharCode(Number.parseInt(Q, 10))
        },
        num_hex: {
          regex: /&#x([0-9a-fA-F]{1,6});/g,
          val: (B, Q) => String.fromCharCode(Number.parseInt(Q, 16))
        }
      };
      this.addExternalEntities = oE9;
      this.parseXml = Q$9;
      this.parseTextData = tE9;
      this.resolveNameSpace = eE9;
      this.buildAttributesMap = B$9;
      this.isItStopNode = I$9;
      this.replaceEntitiesValue = G$9;
      this.readStopNodeData = J$9;
      this.saveTextToParentTag = Y$9;
      this.addChild = Z$9;
    }
  }
  function oE9(A) {
    let B = Object.keys(A);
    for (let Q = 0; Q < B.length; Q++) {
      let Z = B[Q];
      this.lastEntities[Z] = {
        regex: new RegExp("&" + Z + ";", "g"),
        val: A[Z]
      };
    }
  }
  function tE9(A, B, Q, Z, G, Y, I) {
    if (A !== undefined) {
      if (this.options.trimValues && !Z) {
        A = A.trim();
      }
      if (A.length > 0) {
        if (!I) {
          A = this.replaceEntitiesValue(A);
        }
        let W = this.options.tagValueProcessor(B, A, Q, G, Y);
        if (W === null || W === undefined) {
          return A;
        } else if (typeof W !== typeof A || W !== A) {
          return W;
        } else if (this.options.trimValues) {
          return Fe1(A, this.options.parseTagValue, this.options.numberParseOptions);
        } else if (A.trim() === A) {
          return Fe1(A, this.options.parseTagValue, this.options.numberParseOptions);
        } else {
          return A;
        }
      }
    }
  }
  function eE9(A) {
    if (this.options.removeNSPrefix) {
      let B = A.split(":");
      let Q = A.charAt(0) === "/" ? "/" : "";
      if (B[0] === "xmlns") {
        return "";
      }
      if (B.length === 2) {
        A = Q + B[1];
      }
    }
    return A;
  }
  var A$9 = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");
  function B$9(A, B, Q) {
    if (!this.options.ignoreAttributes && typeof A === "string") {
      let Z = g$A.getAllMatches(A, A$9);
      let G = Z.length;
      let Y = {};
      for (let I = 0; I < G; I++) {
        let W = this.resolveNameSpace(Z[I][1]);
        let J = Z[I][4];
        let X = this.options.attributeNamePrefix + W;
        if (W.length) {
          if (this.options.transformAttributeName) {
            X = this.options.transformAttributeName(X);
          }
          if (X === "__proto__") {
            X = "#__proto__";
          }
          if (J !== undefined) {
            if (this.options.trimValues) {
              J = J.trim();
            }
            J = this.replaceEntitiesValue(J);
            let F = this.options.attributeValueProcessor(W, J, B);
            if (F === null || F === undefined) {
              Y[X] = J;
            } else if (typeof F !== typeof J || F !== J) {
              Y[X] = F;
            } else {
              Y[X] = Fe1(J, this.options.parseAttributeValue, this.options.numberParseOptions);
            }
          } else if (this.options.allowBooleanAttributes) {
            Y[X] = true;
          }
        }
      }
      if (!Object.keys(Y).length) {
        return;
      }
      if (this.options.attributesGroupName) {
        let I = {
          [this.options.attributesGroupName]: Y
        };
        return I;
      }
      return Y;
    }
  }
  function Q$9(A) {
    A = A.replace(/\r\n?/g, `
`);
    let B = new S91("!xml");
    let Q = B;
    let Z = "";
    let G = "";
    for (let Y = 0; Y < A.length; Y++) {
      if (A[Y] === "<") {
        if (A[Y + 1] === "/") {
          let W = yh(A, ">", Y, "Closing Tag is not closed.");
          let J = A.substring(Y + 2, W).trim();
          if (this.options.removeNSPrefix) {
            let V = J.indexOf(":");
            if (V !== -1) {
              J = J.substr(V + 1);
            }
          }
          if (this.options.transformTagName) {
            J = this.options.transformTagName(J);
          }
          if (Q) {
            Z = this.saveTextToParentTag(Z, Q, G);
          }
          let X = G.substring(G.lastIndexOf(".") + 1);
          if (J && this.options.unpairedTags.indexOf(J) !== -1) {
            throw new Error(`Unpaired tag can not be used as closing tag: </${J}>`);
          }
          let F = 0;
          if (X && this.options.unpairedTags.indexOf(X) !== -1) {
            F = G.lastIndexOf(".", G.lastIndexOf(".") - 1);
            this.tagsNodeStack.pop();
          } else {
            F = G.lastIndexOf(".");
          }
          G = G.substring(0, F);
          Q = this.tagsNodeStack.pop();
          Z = "";
          Y = W;
        } else if (A[Y + 1] === "?") {
          let W = Xe1(A, Y, false, "?>");
          if (!W) {
            throw new Error("Pi Tag is not closed.");
          }
          Z = this.saveTextToParentTag(Z, Q, G);
          if (this.options.ignoreDeclaration && W.tagName === "?xml" || this.options.ignorePiTags) ;else {
            let J = new S91(W.tagName);
            J.add(this.options.textNodeName, "");
            if (W.tagName !== W.tagExp && W.attrExpPresent) {
              J[":@"] = this.buildAttributesMap(W.tagExp, G, W.tagName);
            }
            this.addChild(Q, J, G);
          }
          Y = W.closeIndex + 1;
        } else if (A.substr(Y + 1, 3) === "!--") {
          let W = yh(A, "-->", Y + 4, "Comment is not closed.");
          if (this.options.commentPropName) {
            let J = A.substring(Y + 4, W - 2);
            Z = this.saveTextToParentTag(Z, Q, G);
            Q.add(this.options.commentPropName, [{
              [this.options.textNodeName]: J
            }]);
          }
          Y = W;
        } else if (A.substr(Y + 1, 2) === "!D") {
          let W = sE9(A, Y);
          this.docTypeEntities = W.entities;
          Y = W.i;
        } else if (A.substr(Y + 1, 2) === "![") {
          let W = yh(A, "]]>", Y, "CDATA is not closed.") - 2;
          let J = A.substring(Y + 9, W);
          Z = this.saveTextToParentTag(Z, Q, G);
          let X = this.parseTextData(J, Q.tagname, G, true, false, true, true);
          if (X == null) {
            X = "";
          }
          if (this.options.cdataPropName) {
            Q.add(this.options.cdataPropName, [{
              [this.options.textNodeName]: J
            }]);
          } else {
            Q.add(this.options.textNodeName, X);
          }
          Y = W + 2;
        } else {
          let W = Xe1(A, Y, this.options.removeNSPrefix);
          let J = W.tagName;
          let X = W.rawTagName;
          let F = W.tagExp;
          let V = W.attrExpPresent;
          let K = W.closeIndex;
          if (this.options.transformTagName) {
            J = this.options.transformTagName(J);
          }
          if (Q && Z) {
            if (Q.tagname !== "!xml") {
              Z = this.saveTextToParentTag(Z, Q, G, false);
            }
          }
          let H = Q;
          if (H && this.options.unpairedTags.indexOf(H.tagname) !== -1) {
            Q = this.tagsNodeStack.pop();
            G = G.substring(0, G.lastIndexOf("."));
          }
          if (J !== B.tagname) {
            G += G ? "." + J : J;
          }
          if (this.isItStopNode(this.options.stopNodes, G, J)) {
            let z = "";
            if (F.length > 0 && F.lastIndexOf("/") === F.length - 1) {
              if (J[J.length - 1] === "/") {
                J = J.substr(0, J.length - 1);
                G = G.substr(0, G.length - 1);
                F = J;
              } else {
                F = F.substr(0, F.length - 1);
              }
              Y = W.closeIndex;
            } else if (this.options.unpairedTags.indexOf(J) !== -1) {
              Y = W.closeIndex;
            } else {
              let C = this.readStopNodeData(A, X, K + 1);
              if (!C) {
                throw new Error(`Unexpected end of ${X}`);
              }
              Y = C.i;
              z = C.tagContent;
            }
            let D = new S91(J);
            if (J !== F && V) {
              D[":@"] = this.buildAttributesMap(F, G, J);
            }
            if (z) {
              z = this.parseTextData(z, J, G, true, V, true, true);
            }
            G = G.substr(0, G.lastIndexOf("."));
            D.add(this.options.textNodeName, z);
            this.addChild(Q, D, G);
          } else {
            if (F.length > 0 && F.lastIndexOf("/") === F.length - 1) {
              if (J[J.length - 1] === "/") {
                J = J.substr(0, J.length - 1);
                G = G.substr(0, G.length - 1);
                F = J;
              } else {
                F = F.substr(0, F.length - 1);
              }
              if (this.options.transformTagName) {
                J = this.options.transformTagName(J);
              }
              let z = new S91(J);
              if (J !== F && V) {
                z[":@"] = this.buildAttributesMap(F, G, J);
              }
              this.addChild(Q, z, G);
              G = G.substr(0, G.lastIndexOf("."));
            } else {
              let z = new S91(J);
              this.tagsNodeStack.push(Q);
              if (J !== F && V) {
                z[":@"] = this.buildAttributesMap(F, G, J);
              }
              this.addChild(Q, z, G);
              Q = z;
            }
            Z = "";
            Y = K;
          }
        }
      } else {
        Z += A[Y];
      }
    }
    return B.child;
  }
  function Z$9(A, B, Q) {
    let Z = this.options.updateTag(B.tagname, Q, B[":@"]);
    if (Z === false) ;else if (typeof Z === "string") {
      B.tagname = Z;
      A.addChild(B);
    } else {
      A.addChild(B);
    }
  }
  function G$9(A) {
    if (this.options.processEntities) {
      for (let B in this.docTypeEntities) {
        let Q = this.docTypeEntities[B];
        A = A.replace(Q.regx, Q.val);
      }
      for (let B in this.lastEntities) {
        let Q = this.lastEntities[B];
        A = A.replace(Q.regex, Q.val);
      }
      if (this.options.htmlEntities) {
        for (let B in this.htmlEntities) {
          let Q = this.htmlEntities[B];
          A = A.replace(Q.regex, Q.val);
        }
      }
      A = A.replace(this.ampEntity.regex, this.ampEntity.val);
    }
    return A;
  }
  function Y$9(A, B, Q, Z) {
    if (A) {
      if (Z === undefined) {
        Z = Object.keys(B.child).length === 0;
      }
      A = this.parseTextData(A, B.tagname, Q, false, B[":@"] ? Object.keys(B[":@"]).length !== 0 : false, Z);
      if (A !== undefined && A !== "") {
        B.add(this.options.textNodeName, A);
      }
      A = "";
    }
    return A;
  }
  function I$9(A, B, Q) {
    let Z = "*." + Q;
    for (let G in A) {
      let Y = A[G];
      if (Z === Y || B === Y) {
        return true;
      }
    }
    return false;
  }
  function W$9(A, B, Q = ">") {
    let Z;
    let G = "";
    for (let Y = B; Y < A.length; Y++) {
      let I = A[Y];
      if (Z) {
        if (I === Z) {
          Z = "";
        }
      } else if (I === "\"" || I === "'") {
        Z = I;
      } else if (I === Q[0]) {
        if (Q[1]) {
          if (A[Y + 1] === Q[1]) {
            return {
              data: G,
              index: Y
            };
          }
        } else {
          return {
            data: G,
            index: Y
          };
        }
      } else if (I === "\t") {
        I = " ";
      }
      G += I;
    }
  }
  function yh(A, B, Q, Z) {
    let G = A.indexOf(B, Q);
    if (G === -1) {
      throw new Error(Z);
    } else {
      return G + B.length - 1;
    }
  }
  function Xe1(A, B, Q, Z = ">") {
    let G = W$9(A, B + 1, Z);
    if (!G) {
      return;
    }
    let {
      data: Y,
      index: I
    } = G;
    let W = Y.search(/\s/);
    let J = Y;
    let X = true;
    if (W !== -1) {
      J = Y.substring(0, W);
      Y = Y.substring(W + 1).trimStart();
    }
    let F = J;
    if (Q) {
      let V = J.indexOf(":");
      if (V !== -1) {
        J = J.substr(V + 1);
        X = J !== G.data.substr(V + 1);
      }
    }
    return {
      tagName: J,
      tagExp: Y,
      closeIndex: I,
      attrExpPresent: X,
      rawTagName: F
    };
  }
  function J$9(A, B, Q) {
    let Z = Q;
    let G = 1;
    for (; Q < A.length; Q++) {
      if (A[Q] === "<") {
        if (A[Q + 1] === "/") {
          let Y = yh(A, ">", Q, `${B} is not closed`);
          if (A.substring(Q + 2, Y).trim() === B) {
            G--;
            if (G === 0) {
              return {
                tagContent: A.substring(Z, Q),
                i: Y
              };
            }
          }
          Q = Y;
        } else if (A[Q + 1] === "?") {
          Q = yh(A, "?>", Q + 1, "StopNode is not closed.");
        } else if (A.substr(Q + 1, 3) === "!--") {
          Q = yh(A, "-->", Q + 3, "StopNode is not closed.");
        } else if (A.substr(Q + 1, 2) === "![") {
          Q = yh(A, "]]>", Q, "StopNode is not closed.") - 2;
        } else {
          let Y = Xe1(A, Q, ">");
          if (Y) {
            if ((Y && Y.tagName) === B && Y.tagExp[Y.tagExp.length - 1] !== "/") {
              G++;
            }
            Q = Y.closeIndex;
          }
        }
      }
    }
  }
  function Fe1(A, B, Q) {
    if (B && typeof A === "string") {
      let Z = A.trim();
      if (Z === "true") {
        return true;
      } else if (Z === "false") {
        return false;
      } else {
        return rE9(A, Q);
      }
    } else if (g$A.isExist(A)) {
      return A;
    } else {
      return "";
    }
  }
  m$A.exports = u$A;
}
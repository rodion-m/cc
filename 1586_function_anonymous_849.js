(IK8, e$A) => {
  var N$9 = t$A();
  var L$9 = {
    attributeNamePrefix: "@_",
    attributesGroupName: false,
    textNodeName: "#text",
    ignoreAttributes: true,
    cdataPropName: false,
    format: false,
    indentBy: "  ",
    suppressEmptyNode: false,
    suppressUnpairedNode: true,
    suppressBooleanAttributes: true,
    tagValueProcessor: function (A, B) {
      return B;
    },
    attributeValueProcessor: function (A, B) {
      return B;
    },
    preserveOrder: false,
    commentPropName: false,
    unpairedTags: [],
    entities: [{
      regex: new RegExp("&", "g"),
      val: "&amp;"
    }, {
      regex: new RegExp(">", "g"),
      val: "&gt;"
    }, {
      regex: new RegExp("<", "g"),
      val: "&lt;"
    }, {
      regex: new RegExp("'", "g"),
      val: "&apos;"
    }, {
      regex: new RegExp("\"", "g"),
      val: "&quot;"
    }],
    processEntities: true,
    stopNodes: [],
    oneListGroup: false
  };
  function sy(A) {
    this.options = Object.assign({}, L$9, A);
    if (this.options.ignoreAttributes || this.options.attributesGroupName) {
      this.isAttribute = function () {
        return false;
      };
    } else {
      this.attrPrefixLen = this.options.attributeNamePrefix.length;
      this.isAttribute = R$9;
    }
    this.processTextOrObjNode = M$9;
    if (this.options.format) {
      this.indentate = O$9;
      this.tagEndChar = `>
`;
      this.newLine = `
`;
    } else {
      this.indentate = function () {
        return "";
      };
      this.tagEndChar = ">";
      this.newLine = "";
    }
  }
  sy.prototype.build = function (A) {
    if (this.options.preserveOrder) {
      return N$9(A, this.options);
    } else {
      if (Array.isArray(A) && this.options.arrayNodeName && this.options.arrayNodeName.length > 1) {
        A = {
          [this.options.arrayNodeName]: A
        };
      }
      return this.j2x(A, 0).val;
    }
  };
  sy.prototype.j2x = function (A, B) {
    let Q = "";
    let Z = "";
    for (let G in A) {
      if (!Object.prototype.hasOwnProperty.call(A, G)) {
        continue;
      }
      if (typeof A[G] === "undefined") {
        if (this.isAttribute(G)) {
          Z += "";
        }
      } else if (A[G] === null) {
        if (this.isAttribute(G)) {
          Z += "";
        } else if (G[0] === "?") {
          Z += this.indentate(B) + "<" + G + "?" + this.tagEndChar;
        } else {
          Z += this.indentate(B) + "<" + G + "/" + this.tagEndChar;
        }
      } else if (A[G] instanceof Date) {
        Z += this.buildTextValNode(A[G], G, "", B);
      } else if (typeof A[G] !== "object") {
        let Y = this.isAttribute(G);
        if (Y) {
          Q += this.buildAttrPairStr(Y, "" + A[G]);
        } else if (G === this.options.textNodeName) {
          let I = this.options.tagValueProcessor(G, "" + A[G]);
          Z += this.replaceEntitiesValue(I);
        } else {
          Z += this.buildTextValNode(A[G], G, "", B);
        }
      } else if (Array.isArray(A[G])) {
        let Y = A[G].length;
        let I = "";
        let W = "";
        for (let J = 0; J < Y; J++) {
          let X = A[G][J];
          if (typeof X === "undefined") ;else if (X === null) {
            if (G[0] === "?") {
              Z += this.indentate(B) + "<" + G + "?" + this.tagEndChar;
            } else {
              Z += this.indentate(B) + "<" + G + "/" + this.tagEndChar;
            }
          } else if (typeof X === "object") {
            if (this.options.oneListGroup) {
              let F = this.j2x(X, B + 1);
              I += F.val;
              if (this.options.attributesGroupName && X.hasOwnProperty(this.options.attributesGroupName)) {
                W += F.attrStr;
              }
            } else {
              I += this.processTextOrObjNode(X, G, B);
            }
          } else if (this.options.oneListGroup) {
            let F = this.options.tagValueProcessor(G, X);
            F = this.replaceEntitiesValue(F);
            I += F;
          } else {
            I += this.buildTextValNode(X, G, "", B);
          }
        }
        if (this.options.oneListGroup) {
          I = this.buildObjectNode(I, G, W, B);
        }
        Z += I;
      } else if (this.options.attributesGroupName && G === this.options.attributesGroupName) {
        let Y = Object.keys(A[G]);
        let I = Y.length;
        for (let W = 0; W < I; W++) {
          Q += this.buildAttrPairStr(Y[W], "" + A[G][Y[W]]);
        }
      } else {
        Z += this.processTextOrObjNode(A[G], G, B);
      }
    }
    return {
      attrStr: Q,
      val: Z
    };
  };
  sy.prototype.buildAttrPairStr = function (A, B) {
    B = this.options.attributeValueProcessor(A, "" + B);
    B = this.replaceEntitiesValue(B);
    if (this.options.suppressBooleanAttributes && B === "true") {
      return " " + A;
    } else {
      return " " + A + "=\"" + B + "\"";
    }
  };
  function M$9(A, B, Q) {
    let Z = this.j2x(A, Q + 1);
    if (A[this.options.textNodeName] !== undefined && Object.keys(A).length === 1) {
      return this.buildTextValNode(A[this.options.textNodeName], B, Z.attrStr, Q);
    } else {
      return this.buildObjectNode(Z.val, B, Z.attrStr, Q);
    }
  }
  sy.prototype.buildObjectNode = function (A, B, Q, Z) {
    if (A === "") {
      if (B[0] === "?") {
        return this.indentate(Z) + "<" + B + Q + "?" + this.tagEndChar;
      } else {
        return this.indentate(Z) + "<" + B + Q + this.closeTag(B) + this.tagEndChar;
      }
    } else {
      let G = "</" + B + this.tagEndChar;
      let Y = "";
      if (B[0] === "?") {
        Y = "?";
        G = "";
      }
      if ((Q || Q === "") && A.indexOf("<") === -1) {
        return this.indentate(Z) + "<" + B + Q + Y + ">" + A + G;
      } else if (this.options.commentPropName !== false && B === this.options.commentPropName && Y.length === 0) {
        return `${this.indentate(Z)}<!--${A}-->${this.newLine}`;
      } else {
        return this.indentate(Z) + "<" + B + Q + Y + this.tagEndChar + A + this.indentate(Z) + G;
      }
    }
  };
  sy.prototype.closeTag = function (A) {
    let B = "";
    if (this.options.unpairedTags.indexOf(A) !== -1) {
      if (!this.options.suppressUnpairedNode) {
        B = "/";
      }
    } else if (this.options.suppressEmptyNode) {
      B = "/";
    } else {
      B = `></${A}`;
    }
    return B;
  };
  sy.prototype.buildTextValNode = function (A, B, Q, Z) {
    if (this.options.cdataPropName !== false && B === this.options.cdataPropName) {
      return `${this.indentate(Z)}<![CDATA[${A}]]>${this.newLine}`;
    } else if (this.options.commentPropName !== false && B === this.options.commentPropName) {
      return `${this.indentate(Z)}<!--${A}-->${this.newLine}`;
    } else if (B[0] === "?") {
      return this.indentate(Z) + "<" + B + Q + "?" + this.tagEndChar;
    } else {
      let G = this.options.tagValueProcessor(B, A);
      G = this.replaceEntitiesValue(G);
      if (G === "") {
        return this.indentate(Z) + "<" + B + Q + this.closeTag(B) + this.tagEndChar;
      } else {
        return this.indentate(Z) + "<" + B + Q + ">" + G + "</" + B + this.tagEndChar;
      }
    }
  };
  sy.prototype.replaceEntitiesValue = function (A) {
    if (A && A.length > 0 && this.options.processEntities) {
      for (let B = 0; B < this.options.entities.length; B++) {
        let Q = this.options.entities[B];
        A = A.replace(Q.regex, Q.val);
      }
    }
    return A;
  };
  function O$9(A) {
    return this.options.indentBy.repeat(A);
  }
  function R$9(A) {
    if (A.startsWith(this.options.attributeNamePrefix) && A !== this.options.textNodeName) {
      return A.substr(this.attrPrefixLen);
    } else {
      return false;
    }
  }
  e$A.exports = sy;
}
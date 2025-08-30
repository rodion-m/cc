(ZxB, GxB) => {
  (function () {
    var A;
    var B = {}.hasOwnProperty;
    GxB.exports = A = function () {
      class Q {
        constructor(Z) {
          var G;
          var Y;
          var I;
          this.assertLegalChar = this.assertLegalChar.bind(this);
          this.assertLegalName = this.assertLegalName.bind(this);
          Z ||= {};
          this.options = Z;
          if (!this.options.version) {
            this.options.version = "1.0";
          }
          Y = Z.stringify || {};
          for (G in Y) {
            if (!B.call(Y, G)) {
              continue;
            }
            I = Y[G];
            this[G] = I;
          }
        }
        name(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalName("" + Z || "");
        }
        text(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar(this.textEscape("" + Z || ""));
        }
        cdata(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          Z = "" + Z || "";
          Z = Z.replace("]]>", "]]]]><![CDATA[>");
          return this.assertLegalChar(Z);
        }
        comment(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          Z = "" + Z || "";
          if (Z.match(/--/)) {
            throw new Error("Comment text cannot contain double-hypen: " + Z);
          }
          return this.assertLegalChar(Z);
        }
        raw(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return "" + Z || "";
        }
        attValue(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar(this.attEscape(Z = "" + Z || ""));
        }
        insTarget(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar("" + Z || "");
        }
        insValue(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          Z = "" + Z || "";
          if (Z.match(/\?>/)) {
            throw new Error("Invalid processing instruction value: " + Z);
          }
          return this.assertLegalChar(Z);
        }
        xmlVersion(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          Z = "" + Z || "";
          if (!Z.match(/1\.[0-9]+/)) {
            throw new Error("Invalid version number: " + Z);
          }
          return Z;
        }
        xmlEncoding(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          Z = "" + Z || "";
          if (!Z.match(/^[A-Za-z](?:[A-Za-z0-9._-])*$/)) {
            throw new Error("Invalid encoding: " + Z);
          }
          return this.assertLegalChar(Z);
        }
        xmlStandalone(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          if (Z) {
            return "yes";
          } else {
            return "no";
          }
        }
        dtdPubID(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar("" + Z || "");
        }
        dtdSysID(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar("" + Z || "");
        }
        dtdElementValue(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar("" + Z || "");
        }
        dtdAttType(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar("" + Z || "");
        }
        dtdAttDefault(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar("" + Z || "");
        }
        dtdEntityValue(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar("" + Z || "");
        }
        dtdNData(Z) {
          if (this.options.noValidation) {
            return Z;
          }
          return this.assertLegalChar("" + Z || "");
        }
        assertLegalChar(Z) {
          var G;
          var Y;
          if (this.options.noValidation) {
            return Z;
          }
          if (this.options.version === "1.0") {
            G = /[\0-\x08\x0B\f\x0E-\x1F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/g;
            if (this.options.invalidCharReplacement !== undefined) {
              Z = Z.replace(G, this.options.invalidCharReplacement);
            } else if (Y = Z.match(G)) {
              throw new Error(`Invalid character in string: ${Z} at index ${Y.index}`);
            }
          } else if (this.options.version === "1.1") {
            G = /[\0\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/g;
            if (this.options.invalidCharReplacement !== undefined) {
              Z = Z.replace(G, this.options.invalidCharReplacement);
            } else if (Y = Z.match(G)) {
              throw new Error(`Invalid character in string: ${Z} at index ${Y.index}`);
            }
          }
          return Z;
        }
        assertLegalName(Z) {
          var G;
          if (this.options.noValidation) {
            return Z;
          }
          Z = this.assertLegalChar(Z);
          G = /^([:A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]|[\uD800-\uDB7F][\uDC00-\uDFFF])([\x2D\.0-:A-Z_a-z\xB7\xC0-\xD6\xD8-\xF6\xF8-\u037D\u037F-\u1FFF\u200C\u200D\u203F\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]|[\uD800-\uDB7F][\uDC00-\uDFFF])*$/;
          if (!Z.match(G)) {
            throw new Error(`Invalid character in name: ${Z}`);
          }
          return Z;
        }
        textEscape(Z) {
          var G;
          if (this.options.noValidation) {
            return Z;
          }
          G = this.options.noDoubleEncoding ? /(?!&(lt|gt|amp|apos|quot);)&/g : /&/g;
          return Z.replace(G, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#xD;");
        }
        attEscape(Z) {
          var G;
          if (this.options.noValidation) {
            return Z;
          }
          G = this.options.noDoubleEncoding ? /(?!&(lt|gt|amp|apos|quot);)&/g : /&/g;
          return Z.replace(G, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;").replace(/\t/g, "&#x9;").replace(/\n/g, "&#xA;").replace(/\r/g, "&#xD;");
        }
      }
      Q.prototype.convertAttKey = "@";
      Q.prototype.convertPIKey = "?";
      Q.prototype.convertTextKey = "#text";
      Q.prototype.convertCDataKey = "#cdata";
      Q.prototype.convertCommentKey = "#comment";
      Q.prototype.convertRawKey = "#raw";
      return Q;
    }.call(this);
  }).call(ZxB);
}
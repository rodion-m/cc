(WxB, JxB) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J;
    var X;
    var F;
    var V;
    var K;
    var H;
    var z;
    var D;
    var C;
    var w = {}.hasOwnProperty;
    ({
      assign: C
    } = QO());
    A = wY();
    J = Tf1();
    X = kf1();
    Q = Of1();
    Z = Rf1();
    V = Mf1();
    H = _f1();
    z = xf1();
    K = vf1();
    F = iM0();
    G = Pf1();
    Y = jf1();
    I = Sf1();
    W = yf1();
    B = zI1();
    JxB.exports = D = class L {
      constructor(N) {
        var T;
        var M;
        var P;
        N ||= {};
        this.options = N;
        M = N.writer || {};
        for (T in M) {
          if (!w.call(M, T)) {
            continue;
          }
          P = M[T];
          this["_" + T] = this[T];
          this[T] = P;
        }
      }
      filterOptions(N) {
        var T;
        N ||= {};
        N = C({}, this.options, N);
        T = {
          writer: this
        };
        T.pretty = N.pretty || false;
        T.allowEmpty = N.allowEmpty || false;
        T.indent = N.indent ?? "  ";
        T.newline = N.newline ?? `
`;
        T.offset = N.offset ?? 0;
        T.width = N.width ?? 0;
        T.dontPrettyTextNodes = N.dontPrettyTextNodes ?? N.dontprettytextnodes ?? 0;
        T.spaceBeforeSlash = N.spaceBeforeSlash ?? N.spacebeforeslash ?? "";
        if (T.spaceBeforeSlash === true) {
          T.spaceBeforeSlash = " ";
        }
        T.suppressPrettyCount = 0;
        T.user = {};
        T.state = B.None;
        return T;
      }
      indent(N, T, M) {
        var P;
        if (!T.pretty || T.suppressPrettyCount) {
          return "";
        } else if (T.pretty) {
          P = (M || 0) + T.offset + 1;
          if (P > 0) {
            return new Array(P).join(T.indent);
          }
        }
        return "";
      }
      endline(N, T, M) {
        if (!T.pretty || T.suppressPrettyCount) {
          return "";
        } else {
          return T.newline;
        }
      }
      attribute(N, T, M) {
        var P;
        this.openAttribute(N, T, M);
        if (T.pretty && T.width > 0) {
          P = N.name + "=\"" + N.value + "\"";
        } else {
          P = " " + N.name + "=\"" + N.value + "\"";
        }
        this.closeAttribute(N, T, M);
        return P;
      }
      cdata(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M) + "<![CDATA[";
        T.state = B.InsideTag;
        P += N.value;
        T.state = B.CloseTag;
        P += "]]>" + this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      comment(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M) + "<!-- ";
        T.state = B.InsideTag;
        P += N.value;
        T.state = B.CloseTag;
        P += " -->" + this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      declaration(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M) + "<?xml";
        T.state = B.InsideTag;
        P += " version=\"" + N.version + "\"";
        if (N.encoding != null) {
          P += " encoding=\"" + N.encoding + "\"";
        }
        if (N.standalone != null) {
          P += " standalone=\"" + N.standalone + "\"";
        }
        T.state = B.CloseTag;
        P += T.spaceBeforeSlash + "?>";
        P += this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      docType(N, T, M) {
        var P;
        var _;
        var b;
        var j;
        var l;
        M ||= 0;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        j = this.indent(N, T, M);
        j += "<!DOCTYPE " + N.root().name;
        if (N.pubID && N.sysID) {
          j += " PUBLIC \"" + N.pubID + "\" \"" + N.sysID + "\"";
        } else if (N.sysID) {
          j += " SYSTEM \"" + N.sysID + "\"";
        }
        if (N.children.length > 0) {
          j += " [";
          j += this.endline(N, T, M);
          T.state = B.InsideTag;
          l = N.children;
          _ = 0;
          b = l.length;
          for (; _ < b; _++) {
            P = l[_];
            j += this.writeChildNode(P, T, M + 1);
          }
          T.state = B.CloseTag;
          j += "]";
        }
        T.state = B.CloseTag;
        j += T.spaceBeforeSlash + ">";
        j += this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return j;
      }
      element(N, T, M) {
        var P;
        var _;
        var b;
        var j;
        var l;
        var u;
        var o;
        var m;
        var S;
        var a;
        var W1;
        var I1;
        var P1;
        var n1;
        var Y0;
        var R0;
        var q0;
        var H1;
        var m1;
        M ||= 0;
        I1 = false;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P1 = this.indent(N, T, M) + "<" + N.name;
        if (T.pretty && T.width > 0) {
          m = P1.length;
          Y0 = N.attribs;
          for (W1 in Y0) {
            if (!w.call(Y0, W1)) {
              continue;
            }
            P = Y0[W1];
            n1 = this.attribute(P, T, M);
            _ = n1.length;
            if (m + _ > T.width) {
              m1 = this.indent(N, T, M + 1) + n1;
              P1 += this.endline(N, T, M) + m1;
              m = m1.length;
            } else {
              m1 = " " + n1;
              P1 += m1;
              m += m1.length;
            }
          }
        } else {
          R0 = N.attribs;
          for (W1 in R0) {
            if (!w.call(R0, W1)) {
              continue;
            }
            P = R0[W1];
            P1 += this.attribute(P, T, M);
          }
        }
        j = N.children.length;
        l = j === 0 ? null : N.children[0];
        if (j === 0 || N.children.every(function (k1) {
          return (k1.type === A.Text || k1.type === A.Raw || k1.type === A.CData) && k1.value === "";
        })) {
          if (T.allowEmpty) {
            P1 += ">";
            T.state = B.CloseTag;
            P1 += "</" + N.name + ">" + this.endline(N, T, M);
          } else {
            T.state = B.CloseTag;
            P1 += T.spaceBeforeSlash + "/>" + this.endline(N, T, M);
          }
        } else if (T.pretty && j === 1 && (l.type === A.Text || l.type === A.Raw || l.type === A.CData) && l.value != null) {
          P1 += ">";
          T.state = B.InsideTag;
          T.suppressPrettyCount++;
          I1 = true;
          P1 += this.writeChildNode(l, T, M + 1);
          T.suppressPrettyCount--;
          I1 = false;
          T.state = B.CloseTag;
          P1 += "</" + N.name + ">" + this.endline(N, T, M);
        } else {
          if (T.dontPrettyTextNodes) {
            q0 = N.children;
            u = 0;
            S = q0.length;
            for (; u < S; u++) {
              b = q0[u];
              if ((b.type === A.Text || b.type === A.Raw || b.type === A.CData) && b.value != null) {
                T.suppressPrettyCount++;
                I1 = true;
                break;
              }
            }
          }
          P1 += ">" + this.endline(N, T, M);
          T.state = B.InsideTag;
          H1 = N.children;
          o = 0;
          a = H1.length;
          for (; o < a; o++) {
            b = H1[o];
            P1 += this.writeChildNode(b, T, M + 1);
          }
          T.state = B.CloseTag;
          P1 += this.indent(N, T, M) + "</" + N.name + ">";
          if (I1) {
            T.suppressPrettyCount--;
          }
          P1 += this.endline(N, T, M);
          T.state = B.None;
        }
        this.closeNode(N, T, M);
        return P1;
      }
      writeChildNode(N, T, M) {
        switch (N.type) {
          case A.CData:
            return this.cdata(N, T, M);
          case A.Comment:
            return this.comment(N, T, M);
          case A.Element:
            return this.element(N, T, M);
          case A.Raw:
            return this.raw(N, T, M);
          case A.Text:
            return this.text(N, T, M);
          case A.ProcessingInstruction:
            return this.processingInstruction(N, T, M);
          case A.Dummy:
            return "";
          case A.Declaration:
            return this.declaration(N, T, M);
          case A.DocType:
            return this.docType(N, T, M);
          case A.AttributeDeclaration:
            return this.dtdAttList(N, T, M);
          case A.ElementDeclaration:
            return this.dtdElement(N, T, M);
          case A.EntityDeclaration:
            return this.dtdEntity(N, T, M);
          case A.NotationDeclaration:
            return this.dtdNotation(N, T, M);
          default:
            throw new Error("Unknown XML node type: " + N.constructor.name);
        }
      }
      processingInstruction(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M) + "<?";
        T.state = B.InsideTag;
        P += N.target;
        if (N.value) {
          P += " " + N.value;
        }
        T.state = B.CloseTag;
        P += T.spaceBeforeSlash + "?>";
        P += this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      raw(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M);
        T.state = B.InsideTag;
        P += N.value;
        T.state = B.CloseTag;
        P += this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      text(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M);
        T.state = B.InsideTag;
        P += N.value;
        T.state = B.CloseTag;
        P += this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      dtdAttList(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M) + "<!ATTLIST";
        T.state = B.InsideTag;
        P += " " + N.elementName + " " + N.attributeName + " " + N.attributeType;
        if (N.defaultValueType !== "#DEFAULT") {
          P += " " + N.defaultValueType;
        }
        if (N.defaultValue) {
          P += " \"" + N.defaultValue + "\"";
        }
        T.state = B.CloseTag;
        P += T.spaceBeforeSlash + ">" + this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      dtdElement(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M) + "<!ELEMENT";
        T.state = B.InsideTag;
        P += " " + N.name + " " + N.value;
        T.state = B.CloseTag;
        P += T.spaceBeforeSlash + ">" + this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      dtdEntity(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M) + "<!ENTITY";
        T.state = B.InsideTag;
        if (N.pe) {
          P += " %";
        }
        P += " " + N.name;
        if (N.value) {
          P += " \"" + N.value + "\"";
        } else {
          if (N.pubID && N.sysID) {
            P += " PUBLIC \"" + N.pubID + "\" \"" + N.sysID + "\"";
          } else if (N.sysID) {
            P += " SYSTEM \"" + N.sysID + "\"";
          }
          if (N.nData) {
            P += " NDATA " + N.nData;
          }
        }
        T.state = B.CloseTag;
        P += T.spaceBeforeSlash + ">" + this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      dtdNotation(N, T, M) {
        var P;
        this.openNode(N, T, M);
        T.state = B.OpenTag;
        P = this.indent(N, T, M) + "<!NOTATION";
        T.state = B.InsideTag;
        P += " " + N.name;
        if (N.pubID && N.sysID) {
          P += " PUBLIC \"" + N.pubID + "\" \"" + N.sysID + "\"";
        } else if (N.pubID) {
          P += " PUBLIC \"" + N.pubID + "\"";
        } else if (N.sysID) {
          P += " SYSTEM \"" + N.sysID + "\"";
        }
        T.state = B.CloseTag;
        P += T.spaceBeforeSlash + ">" + this.endline(N, T, M);
        T.state = B.None;
        this.closeNode(N, T, M);
        return P;
      }
      openNode(N, T, M) {}
      closeNode(N, T, M) {}
      openAttribute(N, T, M) {}
      closeAttribute(N, T, M) {}
    };
  }).call(WxB);
}
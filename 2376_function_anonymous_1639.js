(ie8, Ve2) => {
  var HT6 = PH0();
  var zT6 = SH0();
  var DT6 = jH0();
  var Fe2 = Lx();
  var f7 = Fe2.TAG_NAMES;
  var Gy1 = Fe2.NAMESPACES;
  var CT6 = {
    treeAdapter: HT6
  };
  var UT6 = /&/g;
  var ET6 = /\u00a0/g;
  var $T6 = /"/g;
  var wT6 = /</g;
  var qT6 = />/g;
  class KZ1 {
    constructor(A, B) {
      this.options = zT6(CT6, B);
      this.treeAdapter = this.options.treeAdapter;
      this.html = "";
      this.startNode = A;
    }
    serialize() {
      this._serializeChildNodes(this.startNode);
      return this.html;
    }
    _serializeChildNodes(A) {
      let B = this.treeAdapter.getChildNodes(A);
      if (B) {
        for (let Q = 0, Z = B.length; Q < Z; Q++) {
          let G = B[Q];
          if (this.treeAdapter.isElementNode(G)) {
            this._serializeElement(G);
          } else if (this.treeAdapter.isTextNode(G)) {
            this._serializeTextNode(G);
          } else if (this.treeAdapter.isCommentNode(G)) {
            this._serializeCommentNode(G);
          } else if (this.treeAdapter.isDocumentTypeNode(G)) {
            this._serializeDocumentTypeNode(G);
          }
        }
      }
    }
    _serializeElement(A) {
      let B = this.treeAdapter.getTagName(A);
      let Q = this.treeAdapter.getNamespaceURI(A);
      this.html += "<" + B;
      this._serializeAttributes(A);
      this.html += ">";
      if (B !== f7.AREA && B !== f7.BASE && B !== f7.BASEFONT && B !== f7.BGSOUND && B !== f7.BR && B !== f7.COL && B !== f7.EMBED && B !== f7.FRAME && B !== f7.HR && B !== f7.IMG && B !== f7.INPUT && B !== f7.KEYGEN && B !== f7.LINK && B !== f7.META && B !== f7.PARAM && B !== f7.SOURCE && B !== f7.TRACK && B !== f7.WBR) {
        let Z = B === f7.TEMPLATE && Q === Gy1.HTML ? this.treeAdapter.getTemplateContent(A) : A;
        this._serializeChildNodes(Z);
        this.html += "</" + B + ">";
      }
    }
    _serializeAttributes(A) {
      let B = this.treeAdapter.getAttrList(A);
      for (let Q = 0, Z = B.length; Q < Z; Q++) {
        let G = B[Q];
        let Y = KZ1.escapeString(G.value, true);
        this.html += " ";
        if (!G.namespace) {
          this.html += G.name;
        } else if (G.namespace === Gy1.XML) {
          this.html += "xml:" + G.name;
        } else if (G.namespace === Gy1.XMLNS) {
          if (G.name !== "xmlns") {
            this.html += "xmlns:";
          }
          this.html += G.name;
        } else if (G.namespace === Gy1.XLINK) {
          this.html += "xlink:" + G.name;
        } else {
          this.html += G.prefix + ":" + G.name;
        }
        this.html += "=\"" + Y + "\"";
      }
    }
    _serializeTextNode(A) {
      let B = this.treeAdapter.getTextNodeContent(A);
      let Q = this.treeAdapter.getParentNode(A);
      let Z = undefined;
      if (Q && this.treeAdapter.isElementNode(Q)) {
        Z = this.treeAdapter.getTagName(Q);
      }
      if (Z === f7.STYLE || Z === f7.SCRIPT || Z === f7.XMP || Z === f7.IFRAME || Z === f7.NOEMBED || Z === f7.NOFRAMES || Z === f7.PLAINTEXT || Z === f7.NOSCRIPT) {
        this.html += B;
      } else {
        this.html += KZ1.escapeString(B, false);
      }
    }
    _serializeCommentNode(A) {
      this.html += "<!--" + this.treeAdapter.getCommentNodeContent(A) + "-->";
    }
    _serializeDocumentTypeNode(A) {
      let B = this.treeAdapter.getDocumentTypeNodeName(A);
      this.html += "<" + DT6.serializeContent(B, null, null) + ">";
    }
  }
  KZ1.escapeString = function (A, B) {
    A = A.replace(UT6, "&amp;").replace(ET6, "&nbsp;");
    if (B) {
      A = A.replace($T6, "&quot;");
    } else {
      A = A.replace(wT6, "&lt;").replace(qT6, "&gt;");
    }
    return A;
  };
  Ve2.exports = KZ1;
}
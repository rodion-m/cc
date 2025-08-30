XC5 => {
  var DkB = QI1();
  var AO = DkB.find;
  var ZI1 = DkB.NAMESPACE;
  function rD5(A) {
    return A !== "";
  }
  function oD5(A) {
    if (A) {
      return A.split(/[\t\n\f\r ]+/).filter(rD5);
    } else {
      return [];
    }
  }
  function tD5(A, B) {
    if (!A.hasOwnProperty(B)) {
      A[B] = true;
    }
    return A;
  }
  function JkB(A) {
    if (!A) {
      return [];
    }
    var B = oD5(A);
    return Object.keys(B.reduce(tD5, {}));
  }
  function eD5(A) {
    return function (B) {
      return A && A.indexOf(B) !== -1;
    };
  }
  function YI1(A, B) {
    for (var Q in A) {
      if (Object.prototype.hasOwnProperty.call(A, Q)) {
        B[Q] = A[Q];
      }
    }
  }
  function qH(A, B) {
    var Q = A.prototype;
    if (!(Q instanceof B)) {
      let G = function () {};
      var Z = G;
      G.prototype = B.prototype;
      G = new G();
      YI1(Q, G);
      A.prototype = Q = G;
    }
    if (Q.constructor != A) {
      if (typeof A != "function") {
        console.error("unknown Class:" + A);
      }
      Q.constructor = A;
    }
  }
  var NH = {};
  var ow = NH.ELEMENT_NODE = 1;
  var U01 = NH.ATTRIBUTE_NODE = 2;
  var zf1 = NH.TEXT_NODE = 3;
  var CkB = NH.CDATA_SECTION_NODE = 4;
  var UkB = NH.ENTITY_REFERENCE_NODE = 5;
  var AC5 = NH.ENTITY_NODE = 6;
  var EkB = NH.PROCESSING_INSTRUCTION_NODE = 7;
  var $kB = NH.COMMENT_NODE = 8;
  var wkB = NH.DOCUMENT_NODE = 9;
  var qkB = NH.DOCUMENT_TYPE_NODE = 10;
  var zS = NH.DOCUMENT_FRAGMENT_NODE = 11;
  var BC5 = NH.NOTATION_NODE = 12;
  var wF = {};
  var BJ = {
    1: "Index size error"
  };
  var fP7 = wF.INDEX_SIZE_ERR = 1;
  BJ[2] = "DOMString size error";
  var hP7 = wF.DOMSTRING_SIZE_ERR = 2;
  BJ[3] = "Hierarchy request error";
  var wH = wF.HIERARCHY_REQUEST_ERR = 3;
  BJ[4] = "Wrong document";
  var gP7 = wF.WRONG_DOCUMENT_ERR = 4;
  BJ[5] = "Invalid character";
  var uP7 = wF.INVALID_CHARACTER_ERR = 5;
  BJ[6] = "No data allowed";
  var mP7 = wF.NO_DATA_ALLOWED_ERR = 6;
  BJ[7] = "No modification allowed";
  var dP7 = wF.NO_MODIFICATION_ALLOWED_ERR = 7;
  BJ[8] = "Not found";
  var NkB = wF.NOT_FOUND_ERR = 8;
  BJ[9] = "Not supported";
  var cP7 = wF.NOT_SUPPORTED_ERR = 9;
  BJ[10] = "Attribute in use";
  var XkB = wF.INUSE_ATTRIBUTE_ERR = 10;
  BJ[11] = "Invalid state";
  var lP7 = wF.INVALID_STATE_ERR = 11;
  BJ[12] = "Syntax error";
  var pP7 = wF.SYNTAX_ERR = 12;
  BJ[13] = "Invalid modification";
  var iP7 = wF.INVALID_MODIFICATION_ERR = 13;
  BJ[14] = "Invalid namespace";
  var nP7 = wF.NAMESPACE_ERR = 14;
  BJ[15] = "Invalid access";
  var aP7 = wF.INVALID_ACCESS_ERR = 15;
  function $Y(A, B) {
    if (B instanceof Error) {
      var Q = B;
    } else {
      Q = this;
      Error.call(this, BJ[A]);
      this.message = BJ[A];
      if (Error.captureStackTrace) {
        Error.captureStackTrace(this, $Y);
      }
    }
    Q.code = A;
    if (B) {
      this.message = this.message + ": " + B;
    }
    return Q;
  }
  $Y.prototype = Error.prototype;
  YI1(wF, $Y);
  function HS() {}
  HS.prototype = {
    length: 0,
    item: function (A) {
      if (A >= 0 && A < this.length) {
        return this[A];
      } else {
        return null;
      }
    },
    toString: function (A, B) {
      var Q = [];
      for (var Z = 0; Z < this.length; Z++) {
        C01(this[Z], Q, A, B);
      }
      return Q.join("");
    },
    filter: function (A) {
      return Array.prototype.filter.call(this, A);
    },
    indexOf: function (A) {
      return Array.prototype.indexOf.call(this, A);
    }
  };
  function E01(A, B) {
    this._node = A;
    this._refresh = B;
    kM0(this);
  }
  function kM0(A) {
    var B = A._node._inc || A._node.ownerDocument._inc;
    if (A._inc !== B) {
      var Q = A._refresh(A._node);
      xkB(A, "length", Q.length);
      if (!A.$$length || Q.length < A.$$length) {
        for (var Z = Q.length; Z in A; Z++) {
          if (Object.prototype.hasOwnProperty.call(A, Z)) {
            delete A[Z];
          }
        }
      }
      YI1(Q, A);
      A._inc = B;
    }
  }
  E01.prototype.item = function (A) {
    kM0(this);
    return this[A] || null;
  };
  qH(E01, HS);
  function Df1() {}
  function LkB(A, B) {
    var Q = A.length;
    while (Q--) {
      if (A[Q] === B) {
        return Q;
      }
    }
  }
  function FkB(A, B, Q, Z) {
    if (Z) {
      B[LkB(B, Z)] = Q;
    } else {
      B[B.length++] = Q;
    }
    if (A) {
      Q.ownerElement = A;
      var G = A.ownerDocument;
      if (G) {
        if (Z) {
          RkB(G, A, Z);
        }
        QC5(G, A, Q);
      }
    }
  }
  function VkB(A, B, Q) {
    var Z = LkB(B, Q);
    if (Z >= 0) {
      var G = B.length - 1;
      while (Z < G) {
        B[Z] = B[++Z];
      }
      B.length = G;
      if (A) {
        var Y = A.ownerDocument;
        if (Y) {
          RkB(Y, A, Q);
          Q.ownerElement = null;
        }
      }
    } else {
      throw new $Y(NkB, new Error(A.tagName + "@" + Q));
    }
  }
  Df1.prototype = {
    length: 0,
    item: HS.prototype.item,
    getNamedItem: function (A) {
      var B = this.length;
      while (B--) {
        var Q = this[B];
        if (Q.nodeName == A) {
          return Q;
        }
      }
    },
    setNamedItem: function (A) {
      var B = A.ownerElement;
      if (B && B != this._ownerElement) {
        throw new $Y(XkB);
      }
      var Q = this.getNamedItem(A.nodeName);
      FkB(this._ownerElement, this, A, Q);
      return Q;
    },
    setNamedItemNS: function (A) {
      var B = A.ownerElement;
      var Q;
      if (B && B != this._ownerElement) {
        throw new $Y(XkB);
      }
      Q = this.getNamedItemNS(A.namespaceURI, A.localName);
      FkB(this._ownerElement, this, A, Q);
      return Q;
    },
    removeNamedItem: function (A) {
      var B = this.getNamedItem(A);
      VkB(this._ownerElement, this, B);
      return B;
    },
    removeNamedItemNS: function (A, B) {
      var Q = this.getNamedItemNS(A, B);
      VkB(this._ownerElement, this, Q);
      return Q;
    },
    getNamedItemNS: function (A, B) {
      var Q = this.length;
      while (Q--) {
        var Z = this[Q];
        if (Z.localName == B && Z.namespaceURI == A) {
          return Z;
        }
      }
      return null;
    }
  };
  function MkB() {}
  MkB.prototype = {
    hasFeature: function (A, B) {
      return true;
    },
    createDocument: function (A, B, Q) {
      var Z = new II1();
      Z.implementation = this;
      Z.childNodes = new HS();
      Z.doctype = Q || null;
      if (Q) {
        Z.appendChild(Q);
      }
      if (B) {
        var G = Z.createElementNS(A, B);
        Z.appendChild(G);
      }
      return Z;
    },
    createDocumentType: function (A, B, Q) {
      var Z = new Ef1();
      Z.name = A;
      Z.nodeName = A;
      Z.publicId = B || "";
      Z.systemId = Q || "";
      return Z;
    }
  };
  function a8() {}
  a8.prototype = {
    firstChild: null,
    lastChild: null,
    previousSibling: null,
    nextSibling: null,
    attributes: null,
    parentNode: null,
    childNodes: null,
    ownerDocument: null,
    nodeValue: null,
    namespaceURI: null,
    prefix: null,
    localName: null,
    insertBefore: function (A, B) {
      return Cf1(this, A, B);
    },
    replaceChild: function (A, B) {
      Cf1(this, A, B, PkB);
      if (B) {
        this.removeChild(B);
      }
    },
    removeChild: function (A) {
      return TkB(this, A);
    },
    appendChild: function (A) {
      return this.insertBefore(A, null);
    },
    hasChildNodes: function () {
      return this.firstChild != null;
    },
    cloneNode: function (A) {
      return yM0(this.ownerDocument || this, this, A);
    },
    normalize: function () {
      var A = this.firstChild;
      while (A) {
        var B = A.nextSibling;
        if (B && B.nodeType == zf1 && A.nodeType == zf1) {
          this.removeChild(B);
          A.appendData(B.data);
        } else {
          A.normalize();
          A = B;
        }
      }
    },
    isSupported: function (A, B) {
      return this.ownerDocument.implementation.hasFeature(A, B);
    },
    hasAttributes: function () {
      return this.attributes.length > 0;
    },
    lookupPrefix: function (A) {
      var B = this;
      while (B) {
        var Q = B._nsMap;
        if (Q) {
          for (var Z in Q) {
            if (Object.prototype.hasOwnProperty.call(Q, Z) && Q[Z] === A) {
              return Z;
            }
          }
        }
        B = B.nodeType == U01 ? B.ownerDocument : B.parentNode;
      }
      return null;
    },
    lookupNamespaceURI: function (A) {
      var B = this;
      while (B) {
        var Q = B._nsMap;
        if (Q) {
          if (Object.prototype.hasOwnProperty.call(Q, A)) {
            return Q[A];
          }
        }
        B = B.nodeType == U01 ? B.ownerDocument : B.parentNode;
      }
      return null;
    },
    isDefaultNamespace: function (A) {
      var B = this.lookupPrefix(A);
      return B == null;
    }
  };
  function OkB(A) {
    return A == "<" && "&lt;" || A == ">" && "&gt;" || A == "&" && "&amp;" || A == "\"" && "&quot;" || "&#" + A.charCodeAt() + ";";
  }
  YI1(NH, a8);
  YI1(NH, a8.prototype);
  function GI1(A, B) {
    if (B(A)) {
      return true;
    }
    if (A = A.firstChild) {
      do {
        if (GI1(A, B)) {
          return true;
        }
      } while (A = A.nextSibling);
    }
  }
  function II1() {
    this.ownerDocument = this;
  }
  function QC5(A, B, Q) {
    if (A) {
      A._inc++;
    }
    var Z = Q.namespaceURI;
    if (Z === ZI1.XMLNS) {
      B._nsMap[Q.prefix ? Q.localName : ""] = Q.value;
    }
  }
  function RkB(A, B, Q, Z) {
    if (A) {
      A._inc++;
    }
    var G = Q.namespaceURI;
    if (G === ZI1.XMLNS) {
      delete B._nsMap[Q.prefix ? Q.localName : ""];
    }
  }
  function _M0(A, B, Q) {
    if (A && A._inc) {
      A._inc++;
      var Z = B.childNodes;
      if (Q) {
        Z[Z.length++] = Q;
      } else {
        var G = B.firstChild;
        var Y = 0;
        while (G) {
          Z[Y++] = G;
          G = G.nextSibling;
        }
        Z.length = Y;
        delete Z[Z.length];
      }
    }
  }
  function TkB(A, B) {
    var {
      previousSibling: Q,
      nextSibling: Z
    } = B;
    if (Q) {
      Q.nextSibling = Z;
    } else {
      A.firstChild = Z;
    }
    if (Z) {
      Z.previousSibling = Q;
    } else {
      A.lastChild = Q;
    }
    B.parentNode = null;
    B.previousSibling = null;
    B.nextSibling = null;
    _M0(A.ownerDocument, A);
    return B;
  }
  function ZC5(A) {
    return A && (A.nodeType === a8.DOCUMENT_NODE || A.nodeType === a8.DOCUMENT_FRAGMENT_NODE || A.nodeType === a8.ELEMENT_NODE);
  }
  function GC5(A) {
    return A && (BO(A) || xM0(A) || DS(A) || A.nodeType === a8.DOCUMENT_FRAGMENT_NODE || A.nodeType === a8.COMMENT_NODE || A.nodeType === a8.PROCESSING_INSTRUCTION_NODE);
  }
  function DS(A) {
    return A && A.nodeType === a8.DOCUMENT_TYPE_NODE;
  }
  function BO(A) {
    return A && A.nodeType === a8.ELEMENT_NODE;
  }
  function xM0(A) {
    return A && A.nodeType === a8.TEXT_NODE;
  }
  function KkB(A, B) {
    var Q = A.childNodes || [];
    if (AO(Q, BO) || DS(B)) {
      return false;
    }
    var Z = AO(Q, DS);
    return !B || !Z || !(Q.indexOf(Z) > Q.indexOf(B));
  }
  function HkB(A, B) {
    var Q = A.childNodes || [];
    function Z(Y) {
      return BO(Y) && Y !== B;
    }
    if (AO(Q, Z)) {
      return false;
    }
    var G = AO(Q, DS);
    return !B || !G || !(Q.indexOf(G) > Q.indexOf(B));
  }
  function YC5(A, B, Q) {
    if (!ZC5(A)) {
      throw new $Y(wH, "Unexpected parent node type " + A.nodeType);
    }
    if (Q && Q.parentNode !== A) {
      throw new $Y(NkB, "child not in parent");
    }
    if (!GC5(B) || DS(B) && A.nodeType !== a8.DOCUMENT_NODE) {
      throw new $Y(wH, "Unexpected node type " + B.nodeType + " for parent node type " + A.nodeType);
    }
  }
  function IC5(A, B, Q) {
    var Z = A.childNodes || [];
    var G = B.childNodes || [];
    if (B.nodeType === a8.DOCUMENT_FRAGMENT_NODE) {
      var Y = G.filter(BO);
      if (Y.length > 1 || AO(G, xM0)) {
        throw new $Y(wH, "More than one element or text in fragment");
      }
      if (Y.length === 1 && !KkB(A, Q)) {
        throw new $Y(wH, "Element in fragment can not be inserted before doctype");
      }
    }
    if (BO(B)) {
      if (!KkB(A, Q)) {
        throw new $Y(wH, "Only one element can be added and only after doctype");
      }
    }
    if (DS(B)) {
      if (AO(Z, DS)) {
        throw new $Y(wH, "Only one doctype is allowed");
      }
      var I = AO(Z, BO);
      if (Q && Z.indexOf(I) < Z.indexOf(Q)) {
        throw new $Y(wH, "Doctype can only be inserted before an element");
      }
      if (!Q && I) {
        throw new $Y(wH, "Doctype can not be appended since element is present");
      }
    }
  }
  function PkB(A, B, Q) {
    var Z = A.childNodes || [];
    var G = B.childNodes || [];
    if (B.nodeType === a8.DOCUMENT_FRAGMENT_NODE) {
      var Y = G.filter(BO);
      if (Y.length > 1 || AO(G, xM0)) {
        throw new $Y(wH, "More than one element or text in fragment");
      }
      if (Y.length === 1 && !HkB(A, Q)) {
        throw new $Y(wH, "Element in fragment can not be inserted before doctype");
      }
    }
    if (BO(B)) {
      if (!HkB(A, Q)) {
        throw new $Y(wH, "Only one element can be added and only after doctype");
      }
    }
    if (DS(B)) {
      let J = function (X) {
        return DS(X) && X !== Q;
      };
      var W = J;
      if (AO(Z, J)) {
        throw new $Y(wH, "Only one doctype is allowed");
      }
      var I = AO(Z, BO);
      if (Q && Z.indexOf(I) < Z.indexOf(Q)) {
        throw new $Y(wH, "Doctype can only be inserted before an element");
      }
    }
  }
  function Cf1(A, B, Q, Z) {
    YC5(A, B, Q);
    if (A.nodeType === a8.DOCUMENT_NODE) {
      (Z || IC5)(A, B, Q);
    }
    var G = B.parentNode;
    if (G) {
      G.removeChild(B);
    }
    if (B.nodeType === zS) {
      var Y = B.firstChild;
      if (Y == null) {
        return B;
      }
      var I = B.lastChild;
    } else {
      Y = I = B;
    }
    var W = Q ? Q.previousSibling : A.lastChild;
    Y.previousSibling = W;
    I.nextSibling = Q;
    if (W) {
      W.nextSibling = Y;
    } else {
      A.firstChild = Y;
    }
    if (Q == null) {
      A.lastChild = I;
    } else {
      Q.previousSibling = I;
    }
    do {
      Y.parentNode = A;
    } while (Y !== I && (Y = Y.nextSibling));
    _M0(A.ownerDocument || A, A);
    if (B.nodeType == zS) {
      B.firstChild = B.lastChild = null;
    }
    return B;
  }
  function WC5(A, B) {
    if (B.parentNode) {
      B.parentNode.removeChild(B);
    }
    B.parentNode = A;
    B.previousSibling = A.lastChild;
    B.nextSibling = null;
    if (B.previousSibling) {
      B.previousSibling.nextSibling = B;
    } else {
      A.firstChild = B;
    }
    A.lastChild = B;
    _M0(A.ownerDocument, A, B);
    return B;
  }
  II1.prototype = {
    nodeName: "#document",
    nodeType: wkB,
    doctype: null,
    documentElement: null,
    _inc: 1,
    insertBefore: function (A, B) {
      if (A.nodeType == zS) {
        var Q = A.firstChild;
        while (Q) {
          var Z = Q.nextSibling;
          this.insertBefore(Q, B);
          Q = Z;
        }
        return A;
      }
      Cf1(this, A, B);
      A.ownerDocument = this;
      if (this.documentElement === null && A.nodeType === ow) {
        this.documentElement = A;
      }
      return A;
    },
    removeChild: function (A) {
      if (this.documentElement == A) {
        this.documentElement = null;
      }
      return TkB(this, A);
    },
    replaceChild: function (A, B) {
      Cf1(this, A, B, PkB);
      A.ownerDocument = this;
      if (B) {
        this.removeChild(B);
      }
      if (BO(A)) {
        this.documentElement = A;
      }
    },
    importNode: function (A, B) {
      return _kB(this, A, B);
    },
    getElementById: function (A) {
      var B = null;
      GI1(this.documentElement, function (Q) {
        if (Q.nodeType == ow) {
          if (Q.getAttribute("id") == A) {
            B = Q;
            return true;
          }
        }
      });
      return B;
    },
    getElementsByClassName: function (A) {
      var B = JkB(A);
      return new E01(this, function (Q) {
        var Z = [];
        if (B.length > 0) {
          GI1(Q.documentElement, function (G) {
            if (G !== Q && G.nodeType === ow) {
              var Y = G.getAttribute("class");
              if (Y) {
                var I = A === Y;
                if (!I) {
                  var W = JkB(Y);
                  I = B.every(eD5(W));
                }
                if (I) {
                  Z.push(G);
                }
              }
            }
          });
        }
        return Z;
      });
    },
    createElement: function (A) {
      var B = new wd();
      B.ownerDocument = this;
      B.nodeName = A;
      B.tagName = A;
      B.localName = A;
      B.childNodes = new HS();
      var Q = B.attributes = new Df1();
      Q._ownerElement = B;
      return B;
    },
    createDocumentFragment: function () {
      var A = new $f1();
      A.ownerDocument = this;
      A.childNodes = new HS();
      return A;
    },
    createTextNode: function (A) {
      var B = new vM0();
      B.ownerDocument = this;
      B.appendData(A);
      return B;
    },
    createComment: function (A) {
      var B = new bM0();
      B.ownerDocument = this;
      B.appendData(A);
      return B;
    },
    createCDATASection: function (A) {
      var B = new fM0();
      B.ownerDocument = this;
      B.appendData(A);
      return B;
    },
    createProcessingInstruction: function (A, B) {
      var Q = new gM0();
      Q.ownerDocument = this;
      Q.tagName = Q.nodeName = Q.target = A;
      Q.nodeValue = Q.data = B;
      return Q;
    },
    createAttribute: function (A) {
      var B = new Uf1();
      B.ownerDocument = this;
      B.name = A;
      B.nodeName = A;
      B.localName = A;
      B.specified = true;
      return B;
    },
    createEntityReference: function (A) {
      var B = new hM0();
      B.ownerDocument = this;
      B.nodeName = A;
      return B;
    },
    createElementNS: function (A, B) {
      var Q = new wd();
      var Z = B.split(":");
      var G = Q.attributes = new Df1();
      Q.childNodes = new HS();
      Q.ownerDocument = this;
      Q.nodeName = B;
      Q.tagName = B;
      Q.namespaceURI = A;
      if (Z.length == 2) {
        Q.prefix = Z[0];
        Q.localName = Z[1];
      } else {
        Q.localName = B;
      }
      G._ownerElement = Q;
      return Q;
    },
    createAttributeNS: function (A, B) {
      var Q = new Uf1();
      var Z = B.split(":");
      Q.ownerDocument = this;
      Q.nodeName = B;
      Q.name = B;
      Q.namespaceURI = A;
      Q.specified = true;
      if (Z.length == 2) {
        Q.prefix = Z[0];
        Q.localName = Z[1];
      } else {
        Q.localName = B;
      }
      return Q;
    }
  };
  qH(II1, a8);
  function wd() {
    this._nsMap = {};
  }
  wd.prototype = {
    nodeType: ow,
    hasAttribute: function (A) {
      return this.getAttributeNode(A) != null;
    },
    getAttribute: function (A) {
      var B = this.getAttributeNode(A);
      return B && B.value || "";
    },
    getAttributeNode: function (A) {
      return this.attributes.getNamedItem(A);
    },
    setAttribute: function (A, B) {
      var Q = this.ownerDocument.createAttribute(A);
      Q.value = Q.nodeValue = "" + B;
      this.setAttributeNode(Q);
    },
    removeAttribute: function (A) {
      var B = this.getAttributeNode(A);
      if (B) {
        this.removeAttributeNode(B);
      }
    },
    appendChild: function (A) {
      if (A.nodeType === zS) {
        return this.insertBefore(A, null);
      } else {
        return WC5(this, A);
      }
    },
    setAttributeNode: function (A) {
      return this.attributes.setNamedItem(A);
    },
    setAttributeNodeNS: function (A) {
      return this.attributes.setNamedItemNS(A);
    },
    removeAttributeNode: function (A) {
      return this.attributes.removeNamedItem(A.nodeName);
    },
    removeAttributeNS: function (A, B) {
      var Q = this.getAttributeNodeNS(A, B);
      if (Q) {
        this.removeAttributeNode(Q);
      }
    },
    hasAttributeNS: function (A, B) {
      return this.getAttributeNodeNS(A, B) != null;
    },
    getAttributeNS: function (A, B) {
      var Q = this.getAttributeNodeNS(A, B);
      return Q && Q.value || "";
    },
    setAttributeNS: function (A, B, Q) {
      var Z = this.ownerDocument.createAttributeNS(A, B);
      Z.value = Z.nodeValue = "" + Q;
      this.setAttributeNode(Z);
    },
    getAttributeNodeNS: function (A, B) {
      return this.attributes.getNamedItemNS(A, B);
    },
    getElementsByTagName: function (A) {
      return new E01(this, function (B) {
        var Q = [];
        GI1(B, function (Z) {
          if (Z !== B && Z.nodeType == ow && (A === "*" || Z.tagName == A)) {
            Q.push(Z);
          }
        });
        return Q;
      });
    },
    getElementsByTagNameNS: function (A, B) {
      return new E01(this, function (Q) {
        var Z = [];
        GI1(Q, function (G) {
          if (G !== Q && G.nodeType === ow && (A === "*" || G.namespaceURI === A) && (B === "*" || G.localName == B)) {
            Z.push(G);
          }
        });
        return Z;
      });
    }
  };
  II1.prototype.getElementsByTagName = wd.prototype.getElementsByTagName;
  II1.prototype.getElementsByTagNameNS = wd.prototype.getElementsByTagNameNS;
  qH(wd, a8);
  function Uf1() {}
  Uf1.prototype.nodeType = U01;
  qH(Uf1, a8);
  function WI1() {}
  WI1.prototype = {
    data: "",
    substringData: function (A, B) {
      return this.data.substring(A, A + B);
    },
    appendData: function (A) {
      A = this.data + A;
      this.nodeValue = this.data = A;
      this.length = A.length;
    },
    insertData: function (A, B) {
      this.replaceData(A, 0, B);
    },
    appendChild: function (A) {
      throw new Error(BJ[wH]);
    },
    deleteData: function (A, B) {
      this.replaceData(A, B, "");
    },
    replaceData: function (A, B, Q) {
      var Z = this.data.substring(0, A);
      var G = this.data.substring(A + B);
      Q = Z + Q + G;
      this.nodeValue = this.data = Q;
      this.length = Q.length;
    }
  };
  qH(WI1, a8);
  function vM0() {}
  vM0.prototype = {
    nodeName: "#text",
    nodeType: zf1,
    splitText: function (A) {
      var B = this.data;
      var Q = B.substring(A);
      B = B.substring(0, A);
      this.data = this.nodeValue = B;
      this.length = B.length;
      var Z = this.ownerDocument.createTextNode(Q);
      if (this.parentNode) {
        this.parentNode.insertBefore(Z, this.nextSibling);
      }
      return Z;
    }
  };
  qH(vM0, WI1);
  function bM0() {}
  bM0.prototype = {
    nodeName: "#comment",
    nodeType: $kB
  };
  qH(bM0, WI1);
  function fM0() {}
  fM0.prototype = {
    nodeName: "#cdata-section",
    nodeType: CkB
  };
  qH(fM0, WI1);
  function Ef1() {}
  Ef1.prototype.nodeType = qkB;
  qH(Ef1, a8);
  function SkB() {}
  SkB.prototype.nodeType = BC5;
  qH(SkB, a8);
  function jkB() {}
  jkB.prototype.nodeType = AC5;
  qH(jkB, a8);
  function hM0() {}
  hM0.prototype.nodeType = UkB;
  qH(hM0, a8);
  function $f1() {}
  $f1.prototype.nodeName = "#document-fragment";
  $f1.prototype.nodeType = zS;
  qH($f1, a8);
  function gM0() {}
  gM0.prototype.nodeType = EkB;
  qH(gM0, a8);
  function ykB() {}
  ykB.prototype.serializeToString = function (A, B, Q) {
    return kkB.call(A, B, Q);
  };
  a8.prototype.toString = kkB;
  function kkB(A, B) {
    var Q = [];
    var Z = this.nodeType == 9 && this.documentElement || this;
    var G = Z.prefix;
    var Y = Z.namespaceURI;
    if (Y && G == null) {
      var G = Z.lookupPrefix(Y);
      if (G == null) {
        var I = [{
          namespace: Y,
          prefix: null
        }];
      }
    }
    C01(this, Q, A, B, I);
    return Q.join("");
  }
  function zkB(A, B, Q) {
    var Z = A.prefix || "";
    var G = A.namespaceURI;
    if (!G) {
      return false;
    }
    if (Z === "xml" && G === ZI1.XML || G === ZI1.XMLNS) {
      return false;
    }
    var Y = Q.length;
    while (Y--) {
      var I = Q[Y];
      if (I.prefix === Z) {
        return I.namespace !== G;
      }
    }
    return true;
  }
  function jM0(A, B, Q) {
    A.push(" ", B, "=\"", Q.replace(/[<>&"\t\n\r]/g, OkB), "\"");
  }
  function C01(A, B, Q, Z, G) {
    if (!G) {
      G = [];
    }
    if (Z) {
      A = Z(A);
      if (A) {
        if (typeof A == "string") {
          B.push(A);
          return;
        }
      } else {
        return;
      }
    }
    switch (A.nodeType) {
      case ow:
        var Y = A.attributes;
        var I = Y.length;
        var w = A.firstChild;
        var W = A.tagName;
        Q = ZI1.isHTML(A.namespaceURI) || Q;
        var J = W;
        if (!Q && !A.prefix && A.namespaceURI) {
          var X;
          for (var F = 0; F < Y.length; F++) {
            if (Y.item(F).name === "xmlns") {
              X = Y.item(F).value;
              break;
            }
          }
          if (!X) {
            for (var V = G.length - 1; V >= 0; V--) {
              var K = G[V];
              if (K.prefix === "" && K.namespace === A.namespaceURI) {
                X = K.namespace;
                break;
              }
            }
          }
          if (X !== A.namespaceURI) {
            for (var V = G.length - 1; V >= 0; V--) {
              var K = G[V];
              if (K.namespace === A.namespaceURI) {
                if (K.prefix) {
                  J = K.prefix + ":" + W;
                }
                break;
              }
            }
          }
        }
        B.push("<", J);
        for (var H = 0; H < I; H++) {
          var z = Y.item(H);
          if (z.prefix == "xmlns") {
            G.push({
              prefix: z.localName,
              namespace: z.value
            });
          } else if (z.nodeName == "xmlns") {
            G.push({
              prefix: "",
              namespace: z.value
            });
          }
        }
        for (var H = 0; H < I; H++) {
          var z = Y.item(H);
          if (zkB(z, Q, G)) {
            var D = z.prefix || "";
            var C = z.namespaceURI;
            jM0(B, D ? "xmlns:" + D : "xmlns", C);
            G.push({
              prefix: D,
              namespace: C
            });
          }
          C01(z, B, Q, Z, G);
        }
        if (W === J && zkB(A, Q, G)) {
          var D = A.prefix || "";
          var C = A.namespaceURI;
          jM0(B, D ? "xmlns:" + D : "xmlns", C);
          G.push({
            prefix: D,
            namespace: C
          });
        }
        if (w || Q && !/^(?:meta|link|img|br|hr|input)$/i.test(W)) {
          B.push(">");
          if (Q && /^script$/i.test(W)) {
            while (w) {
              if (w.data) {
                B.push(w.data);
              } else {
                C01(w, B, Q, Z, G.slice());
              }
              w = w.nextSibling;
            }
          } else {
            while (w) {
              C01(w, B, Q, Z, G.slice());
              w = w.nextSibling;
            }
          }
          B.push("</", J, ">");
        } else {
          B.push("/>");
        }
        return;
      case wkB:
      case zS:
        var w = A.firstChild;
        while (w) {
          C01(w, B, Q, Z, G.slice());
          w = w.nextSibling;
        }
        return;
      case U01:
        return jM0(B, A.name, A.value);
      case zf1:
        return B.push(A.data.replace(/[<&>]/g, OkB));
      case CkB:
        return B.push("<![CDATA[", A.data, "]]>");
      case $kB:
        return B.push("<!--", A.data, "-->");
      case qkB:
        var {
          publicId: L,
          systemId: N
        } = A;
        B.push("<!DOCTYPE ", A.name);
        if (L) {
          B.push(" PUBLIC ", L);
          if (N && N != ".") {
            B.push(" ", N);
          }
          B.push(">");
        } else if (N && N != ".") {
          B.push(" SYSTEM ", N, ">");
        } else {
          var T = A.internalSubset;
          if (T) {
            B.push(" [", T, "]");
          }
          B.push(">");
        }
        return;
      case EkB:
        return B.push("<?", A.target, " ", A.data, "?>");
      case UkB:
        return B.push("&", A.nodeName, ";");
      default:
        B.push("??", A.nodeName);
    }
  }
  function _kB(A, B, Q) {
    var Z;
    switch (B.nodeType) {
      case ow:
        Z = B.cloneNode(false);
        Z.ownerDocument = A;
      case zS:
        break;
      case U01:
        Q = true;
        break;
    }
    if (!Z) {
      Z = B.cloneNode(false);
    }
    Z.ownerDocument = A;
    Z.parentNode = null;
    if (Q) {
      var G = B.firstChild;
      while (G) {
        Z.appendChild(_kB(A, G, Q));
        G = G.nextSibling;
      }
    }
    return Z;
  }
  function yM0(A, B, Q) {
    var Z = new B.constructor();
    for (var G in B) {
      if (Object.prototype.hasOwnProperty.call(B, G)) {
        var Y = B[G];
        if (typeof Y != "object") {
          if (Y != Z[G]) {
            Z[G] = Y;
          }
        }
      }
    }
    if (B.childNodes) {
      Z.childNodes = new HS();
    }
    Z.ownerDocument = A;
    switch (Z.nodeType) {
      case ow:
        var I = B.attributes;
        var W = Z.attributes = new Df1();
        var J = I.length;
        W._ownerElement = Z;
        for (var X = 0; X < J; X++) {
          Z.setAttributeNode(yM0(A, I.item(X), true));
        }
        break;
      case U01:
        Q = true;
    }
    if (Q) {
      var F = B.firstChild;
      while (F) {
        Z.appendChild(yM0(A, F, Q));
        F = F.nextSibling;
      }
    }
    return Z;
  }
  function xkB(A, B, Q) {
    A[B] = Q;
  }
  try {
    if (Object.defineProperty) {
      let A = function (B) {
        switch (B.nodeType) {
          case ow:
          case zS:
            var Q = [];
            B = B.firstChild;
            while (B) {
              if (B.nodeType !== 7 && B.nodeType !== 8) {
                Q.push(A(B));
              }
              B = B.nextSibling;
            }
            return Q.join("");
          default:
            return B.nodeValue;
        }
      };
      JC5 = A;
      Object.defineProperty(E01.prototype, "length", {
        get: function () {
          kM0(this);
          return this.$$length;
        }
      });
      Object.defineProperty(a8.prototype, "textContent", {
        get: function () {
          return A(this);
        },
        set: function (B) {
          switch (this.nodeType) {
            case ow:
            case zS:
              while (this.firstChild) {
                this.removeChild(this.firstChild);
              }
              if (B || String(B)) {
                this.appendChild(this.ownerDocument.createTextNode(B));
              }
              break;
            default:
              this.data = B;
              this.value = B;
              this.nodeValue = B;
          }
        }
      });
      xkB = function (B, Q, Z) {
        B["$$" + Q] = Z;
      };
    }
  } catch (A) {}
  var JC5;
  XC5.DocumentType = Ef1;
  XC5.DOMException = $Y;
  XC5.DOMImplementation = MkB;
  XC5.Element = wd;
  XC5.Node = a8;
  XC5.NodeList = HS;
  XC5.XMLSerializer = ykB;
}
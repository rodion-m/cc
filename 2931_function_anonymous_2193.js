(yb7, xbB) => {
  xbB.exports = pv;
  var pO0 = Zh1();
  var eZ = vG();
  var IO = eZ.NAMESPACE;
  var Fh1 = bO0();
  var Aq = CX();
  var iO0 = Sd();
  var n$5 = MO0();
  var Xh1 = DbB();
  var d01 = tf1();
  var a$5 = hO0();
  var nO0 = Wh1();
  var ybB = Qh1();
  var s$5 = Jh1();
  var r$5 = cO0();
  var kbB = lO0();
  var jbB = Object.create(null);
  function pv(A, B, Q, Z) {
    ybB.call(this);
    this.nodeType = Aq.ELEMENT_NODE;
    this.ownerDocument = A;
    this.localName = B;
    this.namespaceURI = Q;
    this.prefix = Z;
    this._tagName = undefined;
    this._attrsByQName = Object.create(null);
    this._attrsByLName = Object.create(null);
    this._attrKeys = [];
  }
  function aO0(A, B) {
    if (A.nodeType === Aq.TEXT_NODE) {
      B.push(A._data);
    } else {
      for (var Q = 0, Z = A.childNodes.length; Q < Z; Q++) {
        aO0(A.childNodes[Q], B);
      }
    }
  }
  pv.prototype = Object.create(ybB.prototype, {
    isHTML: {
      get: function A() {
        return this.namespaceURI === IO.HTML && this.ownerDocument.isHTML;
      }
    },
    tagName: {
      get: function A() {
        if (this._tagName === undefined) {
          var B;
          if (this.prefix === null) {
            B = this.localName;
          } else {
            B = this.prefix + ":" + this.localName;
          }
          if (this.isHTML) {
            var Q = jbB[B];
            if (!Q) {
              jbB[B] = Q = eZ.toASCIIUpperCase(B);
            }
            B = Q;
          }
          this._tagName = B;
        }
        return this._tagName;
      }
    },
    nodeName: {
      get: function () {
        return this.tagName;
      }
    },
    nodeValue: {
      get: function () {
        return null;
      },
      set: function () {}
    },
    textContent: {
      get: function () {
        var A = [];
        aO0(this, A);
        return A.join("");
      },
      set: function (A) {
        this.removeChildren();
        if (A !== null && A !== undefined && A !== "") {
          this._appendChild(this.ownerDocument.createTextNode(A));
        }
      }
    },
    innerText: {
      get: function () {
        var A = [];
        aO0(this, A);
        return A.join("").replace(/[ \t\n\f\r]+/g, " ").trim();
      },
      set: function (A) {
        this.removeChildren();
        if (A !== null && A !== undefined && A !== "") {
          this._appendChild(this.ownerDocument.createTextNode(A));
        }
      }
    },
    innerHTML: {
      get: function () {
        return this.serialize();
      },
      set: eZ.nyi
    },
    outerHTML: {
      get: function () {
        return n$5.serializeOne(this, {
          nodeType: 0
        });
      },
      set: function (A) {
        var B = this.ownerDocument;
        var Q = this.parentNode;
        if (Q === null) {
          return;
        }
        if (Q.nodeType === Aq.DOCUMENT_NODE) {
          eZ.NoModificationAllowedError();
        }
        if (Q.nodeType === Aq.DOCUMENT_FRAGMENT_NODE) {
          Q = Q.ownerDocument.createElement("body");
        }
        var Z = B.implementation.mozHTMLParser(B._address, Q);
        Z.parse(A === null ? "" : String(A), true);
        this.replaceWith(Z._asDocumentFragment());
      }
    },
    _insertAdjacent: {
      value: function A(B, Q) {
        var Z = false;
        switch (B) {
          case "beforebegin":
            Z = true;
          case "afterend":
            var G = this.parentNode;
            if (G === null) {
              return null;
            }
            return G.insertBefore(Q, Z ? this : this.nextSibling);
          case "afterbegin":
            Z = true;
          case "beforeend":
            return this.insertBefore(Q, Z ? this.firstChild : null);
          default:
            return eZ.SyntaxError();
        }
      }
    },
    insertAdjacentElement: {
      value: function A(B, Q) {
        if (Q.nodeType !== Aq.ELEMENT_NODE) {
          throw new TypeError("not an element");
        }
        B = eZ.toASCIILowerCase(String(B));
        return this._insertAdjacent(B, Q);
      }
    },
    insertAdjacentText: {
      value: function A(B, Q) {
        var Z = this.ownerDocument.createTextNode(Q);
        B = eZ.toASCIILowerCase(String(B));
        this._insertAdjacent(B, Z);
      }
    },
    insertAdjacentHTML: {
      value: function A(B, Q) {
        B = eZ.toASCIILowerCase(String(B));
        Q = String(Q);
        var Z;
        switch (B) {
          case "beforebegin":
          case "afterend":
            Z = this.parentNode;
            if (Z === null || Z.nodeType === Aq.DOCUMENT_NODE) {
              eZ.NoModificationAllowedError();
            }
            break;
          case "afterbegin":
          case "beforeend":
            Z = this;
            break;
          default:
            eZ.SyntaxError();
        }
        if (!(Z instanceof pv) || Z.ownerDocument.isHTML && Z.localName === "html" && Z.namespaceURI === IO.HTML) {
          Z = Z.ownerDocument.createElementNS(IO.HTML, "body");
        }
        var G = this.ownerDocument.implementation.mozHTMLParser(this.ownerDocument._address, Z);
        G.parse(Q, true);
        this._insertAdjacent(B, G._asDocumentFragment());
      }
    },
    children: {
      get: function () {
        if (!this._children) {
          this._children = new _bB(this);
        }
        return this._children;
      }
    },
    attributes: {
      get: function () {
        if (!this._attributes) {
          this._attributes = new rO0(this);
        }
        return this._attributes;
      }
    },
    firstElementChild: {
      get: function () {
        for (var A = this.firstChild; A !== null; A = A.nextSibling) {
          if (A.nodeType === Aq.ELEMENT_NODE) {
            return A;
          }
        }
        return null;
      }
    },
    lastElementChild: {
      get: function () {
        for (var A = this.lastChild; A !== null; A = A.previousSibling) {
          if (A.nodeType === Aq.ELEMENT_NODE) {
            return A;
          }
        }
        return null;
      }
    },
    childElementCount: {
      get: function () {
        return this.children.length;
      }
    },
    nextElement: {
      value: function (A) {
        if (!A) {
          A = this.ownerDocument.documentElement;
        }
        var B = this.firstElementChild;
        if (!B) {
          if (this === A) {
            return null;
          }
          B = this.nextElementSibling;
        }
        if (B) {
          return B;
        }
        for (var Q = this.parentElement; Q && Q !== A; Q = Q.parentElement) {
          B = Q.nextElementSibling;
          if (B) {
            return B;
          }
        }
        return null;
      }
    },
    getElementsByTagName: {
      value: function A(B) {
        var Q;
        if (!B) {
          return new iO0();
        }
        if (B === "*") {
          Q = function () {
            return true;
          };
        } else if (this.isHTML) {
          Q = o$5(B);
        } else {
          Q = sO0(B);
        }
        return new Xh1(this, Q);
      }
    },
    getElementsByTagNameNS: {
      value: function A(B, Q) {
        var Z;
        if (B === "*" && Q === "*") {
          Z = function () {
            return true;
          };
        } else if (B === "*") {
          Z = sO0(Q);
        } else if (Q === "*") {
          Z = t$5(B);
        } else {
          Z = e$5(B, Q);
        }
        return new Xh1(this, Z);
      }
    },
    getElementsByClassName: {
      value: function A(B) {
        B = String(B).trim();
        if (B === "") {
          var Q = new iO0();
          return Q;
        }
        B = B.split(/[ \t\r\n\f]+/);
        return new Xh1(this, Aw5(B));
      }
    },
    getElementsByName: {
      value: function A(B) {
        return new Xh1(this, Bw5(String(B)));
      }
    },
    clone: {
      value: function A() {
        var B;
        if (this.namespaceURI !== IO.HTML || this.prefix || !this.ownerDocument.isHTML) {
          B = this.ownerDocument.createElementNS(this.namespaceURI, this.prefix !== null ? this.prefix + ":" + this.localName : this.localName);
        } else {
          B = this.ownerDocument.createElement(this.localName);
        }
        for (var Q = 0, Z = this._attrKeys.length; Q < Z; Q++) {
          var G = this._attrKeys[Q];
          var Y = this._attrsByLName[G];
          var I = Y.cloneNode();
          I._setOwnerElement(B);
          B._attrsByLName[G] = I;
          B._addQName(I);
        }
        B._attrKeys = this._attrKeys.concat();
        return B;
      }
    },
    isEqual: {
      value: function A(B) {
        if (this.localName !== B.localName || this.namespaceURI !== B.namespaceURI || this.prefix !== B.prefix || this._numattrs !== B._numattrs) {
          return false;
        }
        for (var Q = 0, Z = this._numattrs; Q < Z; Q++) {
          var G = this._attr(Q);
          if (!B.hasAttributeNS(G.namespaceURI, G.localName)) {
            return false;
          }
          if (B.getAttributeNS(G.namespaceURI, G.localName) !== G.value) {
            return false;
          }
        }
        return true;
      }
    },
    _lookupNamespacePrefix: {
      value: function A(B, Q) {
        if (this.namespaceURI && this.namespaceURI === B && this.prefix !== null && Q.lookupNamespaceURI(this.prefix) === B) {
          return this.prefix;
        }
        for (var Z = 0, G = this._numattrs; Z < G; Z++) {
          var Y = this._attr(Z);
          if (Y.prefix === "xmlns" && Y.value === B && Q.lookupNamespaceURI(Y.localName) === B) {
            return Y.localName;
          }
        }
        var I = this.parentElement;
        if (I) {
          return I._lookupNamespacePrefix(B, Q);
        } else {
          return null;
        }
      }
    },
    lookupNamespaceURI: {
      value: function A(B) {
        if (B === "" || B === undefined) {
          B = null;
        }
        if (this.namespaceURI !== null && this.prefix === B) {
          return this.namespaceURI;
        }
        for (var Q = 0, Z = this._numattrs; Q < Z; Q++) {
          var G = this._attr(Q);
          if (G.namespaceURI === IO.XMLNS) {
            if (G.prefix === "xmlns" && G.localName === B || B === null && G.prefix === null && G.localName === "xmlns") {
              return G.value || null;
            }
          }
        }
        var Y = this.parentElement;
        if (Y) {
          return Y.lookupNamespaceURI(B);
        } else {
          return null;
        }
      }
    },
    getAttribute: {
      value: function A(B) {
        var Q = this.getAttributeNode(B);
        if (Q) {
          return Q.value;
        } else {
          return null;
        }
      }
    },
    getAttributeNS: {
      value: function A(B, Q) {
        var Z = this.getAttributeNodeNS(B, Q);
        if (Z) {
          return Z.value;
        } else {
          return null;
        }
      }
    },
    getAttributeNode: {
      value: function A(B) {
        B = String(B);
        if (/[A-Z]/.test(B) && this.isHTML) {
          B = eZ.toASCIILowerCase(B);
        }
        var Q = this._attrsByQName[B];
        if (!Q) {
          return null;
        }
        if (Array.isArray(Q)) {
          Q = Q[0];
        }
        return Q;
      }
    },
    getAttributeNodeNS: {
      value: function A(B, Q) {
        B = B === undefined || B === null ? "" : String(B);
        Q = String(Q);
        var Z = this._attrsByLName[B + "|" + Q];
        if (Z) {
          return Z;
        } else {
          return null;
        }
      }
    },
    hasAttribute: {
      value: function A(B) {
        B = String(B);
        if (/[A-Z]/.test(B) && this.isHTML) {
          B = eZ.toASCIILowerCase(B);
        }
        return this._attrsByQName[B] !== undefined;
      }
    },
    hasAttributeNS: {
      value: function A(B, Q) {
        B = B === undefined || B === null ? "" : String(B);
        Q = String(Q);
        var Z = B + "|" + Q;
        return this._attrsByLName[Z] !== undefined;
      }
    },
    hasAttributes: {
      value: function A() {
        return this._numattrs > 0;
      }
    },
    toggleAttribute: {
      value: function A(B, Q) {
        B = String(B);
        if (!pO0.isValidName(B)) {
          eZ.InvalidCharacterError();
        }
        if (/[A-Z]/.test(B) && this.isHTML) {
          B = eZ.toASCIILowerCase(B);
        }
        var Z = this._attrsByQName[B];
        if (Z === undefined) {
          if (Q === undefined || Q === true) {
            this._setAttribute(B, "");
            return true;
          }
          return false;
        } else {
          if (Q === undefined || Q === false) {
            this.removeAttribute(B);
            return false;
          }
          return true;
        }
      }
    },
    _setAttribute: {
      value: function A(B, Q) {
        var Z = this._attrsByQName[B];
        var G;
        if (!Z) {
          Z = this._newattr(B);
          G = true;
        } else if (Array.isArray(Z)) {
          Z = Z[0];
        }
        Z.value = Q;
        if (this._attributes) {
          this._attributes[B] = Z;
        }
        if (G && this._newattrhook) {
          this._newattrhook(B, Q);
        }
      }
    },
    setAttribute: {
      value: function A(B, Q) {
        B = String(B);
        if (!pO0.isValidName(B)) {
          eZ.InvalidCharacterError();
        }
        if (/[A-Z]/.test(B) && this.isHTML) {
          B = eZ.toASCIILowerCase(B);
        }
        this._setAttribute(B, String(Q));
      }
    },
    _setAttributeNS: {
      value: function A(B, Q, Z) {
        var G = Q.indexOf(":");
        var Y;
        var I;
        if (G < 0) {
          Y = null;
          I = Q;
        } else {
          Y = Q.substring(0, G);
          I = Q.substring(G + 1);
        }
        if (B === "" || B === undefined) {
          B = null;
        }
        var W = (B === null ? "" : B) + "|" + I;
        var J = this._attrsByLName[W];
        var X;
        if (!J) {
          J = new TI1(this, I, Y, B);
          X = true;
          this._attrsByLName[W] = J;
          if (this._attributes) {
            this._attributes[this._attrKeys.length] = J;
          }
          this._attrKeys.push(W);
          this._addQName(J);
        }
        J.value = Z;
        if (X && this._newattrhook) {
          this._newattrhook(Q, Z);
        }
      }
    },
    setAttributeNS: {
      value: function A(B, Q, Z) {
        B = B === null || B === undefined || B === "" ? null : String(B);
        Q = String(Q);
        if (!pO0.isValidQName(Q)) {
          eZ.InvalidCharacterError();
        }
        var G = Q.indexOf(":");
        var Y = G < 0 ? null : Q.substring(0, G);
        if (Y !== null && B === null || Y === "xml" && B !== IO.XML || (Q === "xmlns" || Y === "xmlns") && B !== IO.XMLNS || B === IO.XMLNS && Q !== "xmlns" && Y !== "xmlns") {
          eZ.NamespaceError();
        }
        this._setAttributeNS(B, Q, String(Z));
      }
    },
    setAttributeNode: {
      value: function A(B) {
        if (B.ownerElement !== null && B.ownerElement !== this) {
          throw new d01(d01.INUSE_ATTRIBUTE_ERR);
        }
        var Q = null;
        var Z = this._attrsByQName[B.name];
        if (Z) {
          if (!Array.isArray(Z)) {
            Z = [Z];
          }
          if (Z.some(function (G) {
            return G === B;
          })) {
            return B;
          } else if (B.ownerElement !== null) {
            throw new d01(d01.INUSE_ATTRIBUTE_ERR);
          }
          Z.forEach(function (G) {
            this.removeAttributeNode(G);
          }, this);
          Q = Z[0];
        }
        this.setAttributeNodeNS(B);
        return Q;
      }
    },
    setAttributeNodeNS: {
      value: function A(B) {
        if (B.ownerElement !== null) {
          throw new d01(d01.INUSE_ATTRIBUTE_ERR);
        }
        var Q = B.namespaceURI;
        var Z = (Q === null ? "" : Q) + "|" + B.localName;
        var G = this._attrsByLName[Z];
        if (G) {
          this.removeAttributeNode(G);
        }
        B._setOwnerElement(this);
        this._attrsByLName[Z] = B;
        if (this._attributes) {
          this._attributes[this._attrKeys.length] = B;
        }
        this._attrKeys.push(Z);
        this._addQName(B);
        if (this._newattrhook) {
          this._newattrhook(B.name, B.value);
        }
        return G || null;
      }
    },
    removeAttribute: {
      value: function A(B) {
        B = String(B);
        if (/[A-Z]/.test(B) && this.isHTML) {
          B = eZ.toASCIILowerCase(B);
        }
        var Q = this._attrsByQName[B];
        if (!Q) {
          return;
        }
        if (Array.isArray(Q)) {
          if (Q.length > 2) {
            Q = Q.shift();
          } else {
            this._attrsByQName[B] = Q[1];
            Q = Q[0];
          }
        } else {
          this._attrsByQName[B] = undefined;
        }
        var Z = Q.namespaceURI;
        var G = (Z === null ? "" : Z) + "|" + Q.localName;
        this._attrsByLName[G] = undefined;
        var Y = this._attrKeys.indexOf(G);
        if (this._attributes) {
          Array.prototype.splice.call(this._attributes, Y, 1);
          this._attributes[B] = undefined;
        }
        this._attrKeys.splice(Y, 1);
        var I = Q.onchange;
        Q._setOwnerElement(null);
        if (I) {
          I.call(Q, this, Q.localName, Q.value, null);
        }
        if (this.rooted) {
          this.ownerDocument.mutateRemoveAttr(Q);
        }
      }
    },
    removeAttributeNS: {
      value: function A(B, Q) {
        B = B === undefined || B === null ? "" : String(B);
        Q = String(Q);
        var Z = B + "|" + Q;
        var G = this._attrsByLName[Z];
        if (!G) {
          return;
        }
        this._attrsByLName[Z] = undefined;
        var Y = this._attrKeys.indexOf(Z);
        if (this._attributes) {
          Array.prototype.splice.call(this._attributes, Y, 1);
        }
        this._attrKeys.splice(Y, 1);
        this._removeQName(G);
        var I = G.onchange;
        G._setOwnerElement(null);
        if (I) {
          I.call(G, this, G.localName, G.value, null);
        }
        if (this.rooted) {
          this.ownerDocument.mutateRemoveAttr(G);
        }
      }
    },
    removeAttributeNode: {
      value: function A(B) {
        var Q = B.namespaceURI;
        var Z = (Q === null ? "" : Q) + "|" + B.localName;
        if (this._attrsByLName[Z] !== B) {
          eZ.NotFoundError();
        }
        this.removeAttributeNS(Q, B.localName);
        return B;
      }
    },
    getAttributeNames: {
      value: function A() {
        var B = this;
        return this._attrKeys.map(function (Q) {
          return B._attrsByLName[Q].name;
        });
      }
    },
    _getattr: {
      value: function A(B) {
        var Q = this._attrsByQName[B];
        if (Q) {
          return Q.value;
        } else {
          return null;
        }
      }
    },
    _setattr: {
      value: function A(B, Q) {
        var Z = this._attrsByQName[B];
        var G;
        if (!Z) {
          Z = this._newattr(B);
          G = true;
        }
        Z.value = String(Q);
        if (this._attributes) {
          this._attributes[B] = Z;
        }
        if (G && this._newattrhook) {
          this._newattrhook(B, Q);
        }
      }
    },
    _newattr: {
      value: function A(B) {
        var Q = new TI1(this, B, null, null);
        var Z = "|" + B;
        this._attrsByQName[B] = Q;
        this._attrsByLName[Z] = Q;
        if (this._attributes) {
          this._attributes[this._attrKeys.length] = Q;
        }
        this._attrKeys.push(Z);
        return Q;
      }
    },
    _addQName: {
      value: function (A) {
        var B = A.name;
        var Q = this._attrsByQName[B];
        if (!Q) {
          this._attrsByQName[B] = A;
        } else if (Array.isArray(Q)) {
          Q.push(A);
        } else {
          this._attrsByQName[B] = [Q, A];
        }
        if (this._attributes) {
          this._attributes[B] = A;
        }
      }
    },
    _removeQName: {
      value: function (A) {
        var B = A.name;
        var Q = this._attrsByQName[B];
        if (Array.isArray(Q)) {
          var Z = Q.indexOf(A);
          eZ.assert(Z !== -1);
          if (Q.length === 2) {
            this._attrsByQName[B] = Q[1 - Z];
            if (this._attributes) {
              this._attributes[B] = this._attrsByQName[B];
            }
          } else {
            Q.splice(Z, 1);
            if (this._attributes && this._attributes[B] === A) {
              this._attributes[B] = Q[0];
            }
          }
        } else {
          eZ.assert(Q === A);
          this._attrsByQName[B] = undefined;
          if (this._attributes) {
            this._attributes[B] = undefined;
          }
        }
      }
    },
    _numattrs: {
      get: function () {
        return this._attrKeys.length;
      }
    },
    _attr: {
      value: function (A) {
        return this._attrsByLName[this._attrKeys[A]];
      }
    },
    id: Fh1.property({
      name: "id"
    }),
    className: Fh1.property({
      name: "class"
    }),
    classList: {
      get: function () {
        var A = this;
        if (this._classList) {
          return this._classList;
        }
        var B = new a$5(function () {
          return A.className || "";
        }, function (Q) {
          A.className = Q;
        });
        this._classList = B;
        return B;
      },
      set: function (A) {
        this.className = A;
      }
    },
    matches: {
      value: function (A) {
        return nO0.matches(this, A);
      }
    },
    closest: {
      value: function (A) {
        var B = this;
        do {
          if (B.matches && B.matches(A)) {
            return B;
          }
          B = B.parentElement || B.parentNode;
        } while (B !== null && B.nodeType === Aq.ELEMENT_NODE);
        return null;
      }
    },
    querySelector: {
      value: function (A) {
        return nO0(A, this)[0];
      }
    },
    querySelectorAll: {
      value: function (A) {
        var B = nO0(A, this);
        if (B.item) {
          return B;
        } else {
          return new iO0(B);
        }
      }
    }
  });
  Object.defineProperties(pv.prototype, s$5);
  Object.defineProperties(pv.prototype, r$5);
  Fh1.registerChangeHandler(pv, "id", function (A, B, Q, Z) {
    if (A.rooted) {
      if (Q) {
        A.ownerDocument.delId(Q, A);
      }
      if (Z) {
        A.ownerDocument.addId(Z, A);
      }
    }
  });
  Fh1.registerChangeHandler(pv, "class", function (A, B, Q, Z) {
    if (A._classList) {
      A._classList._update();
    }
  });
  function TI1(A, B, Q, Z, G) {
    this.localName = B;
    this.prefix = Q === null || Q === "" ? null : "" + Q;
    this.namespaceURI = Z === null || Z === "" ? null : "" + Z;
    this.data = G;
    this._setOwnerElement(A);
  }
  TI1.prototype = Object.create(Object.prototype, {
    ownerElement: {
      get: function () {
        return this._ownerElement;
      }
    },
    _setOwnerElement: {
      value: function A(B) {
        this._ownerElement = B;
        if (this.prefix === null && this.namespaceURI === null && B) {
          this.onchange = B._attributeChangeHandlers[this.localName];
        } else {
          this.onchange = null;
        }
      }
    },
    name: {
      get: function () {
        if (this.prefix) {
          return this.prefix + ":" + this.localName;
        } else {
          return this.localName;
        }
      }
    },
    specified: {
      get: function () {
        return true;
      }
    },
    value: {
      get: function () {
        return this.data;
      },
      set: function (A) {
        var B = this.data;
        A = A === undefined ? "" : A + "";
        if (A === B) {
          return;
        }
        this.data = A;
        if (this.ownerElement) {
          if (this.onchange) {
            this.onchange(this.ownerElement, this.localName, B, A);
          }
          if (this.ownerElement.rooted) {
            this.ownerElement.ownerDocument.mutateAttr(this, B);
          }
        }
      }
    },
    cloneNode: {
      value: function A(B) {
        return new TI1(null, this.localName, this.prefix, this.namespaceURI, this.data);
      }
    },
    nodeType: {
      get: function () {
        return Aq.ATTRIBUTE_NODE;
      }
    },
    nodeName: {
      get: function () {
        return this.name;
      }
    },
    nodeValue: {
      get: function () {
        return this.value;
      },
      set: function (A) {
        this.value = A;
      }
    },
    textContent: {
      get: function () {
        return this.value;
      },
      set: function (A) {
        if (A === null || A === undefined) {
          A = "";
        }
        this.value = A;
      }
    },
    innerText: {
      get: function () {
        return this.value;
      },
      set: function (A) {
        if (A === null || A === undefined) {
          A = "";
        }
        this.value = A;
      }
    }
  });
  pv._Attr = TI1;
  function rO0(A) {
    kbB.call(this, A);
    for (var B in A._attrsByQName) {
      this[B] = A._attrsByQName[B];
    }
    for (var Q = 0; Q < A._attrKeys.length; Q++) {
      this[Q] = A._attrsByLName[A._attrKeys[Q]];
    }
  }
  rO0.prototype = Object.create(kbB.prototype, {
    length: {
      get: function () {
        return this.element._attrKeys.length;
      },
      set: function () {}
    },
    item: {
      value: function (A) {
        A = A >>> 0;
        if (A >= this.length) {
          return null;
        }
        return this.element._attrsByLName[this.element._attrKeys[A]];
      }
    }
  });
  if (globalThis.Symbol?.iterator) {
    rO0.prototype[globalThis.Symbol.iterator] = function () {
      var A = 0;
      var B = this.length;
      var Q = this;
      return {
        next: function () {
          if (A < B) {
            return {
              value: Q.item(A++)
            };
          }
          return {
            done: true
          };
        }
      };
    };
  }
  function _bB(A) {
    this.element = A;
    this.updateCache();
  }
  _bB.prototype = Object.create(Object.prototype, {
    length: {
      get: function () {
        this.updateCache();
        return this.childrenByNumber.length;
      }
    },
    item: {
      value: function A(B) {
        this.updateCache();
        return this.childrenByNumber[B] || null;
      }
    },
    namedItem: {
      value: function A(B) {
        this.updateCache();
        return this.childrenByName[B] || null;
      }
    },
    namedItems: {
      get: function () {
        this.updateCache();
        return this.childrenByName;
      }
    },
    updateCache: {
      value: function A() {
        var B = /^(a|applet|area|embed|form|frame|frameset|iframe|img|object)$/;
        if (this.lastModTime !== this.element.lastModTime) {
          this.lastModTime = this.element.lastModTime;
          var Q = this.childrenByNumber && this.childrenByNumber.length || 0;
          for (var Z = 0; Z < Q; Z++) {
            this[Z] = undefined;
          }
          this.childrenByNumber = [];
          this.childrenByName = Object.create(null);
          for (var G = this.element.firstChild; G !== null; G = G.nextSibling) {
            if (G.nodeType === Aq.ELEMENT_NODE) {
              this[this.childrenByNumber.length] = G;
              this.childrenByNumber.push(G);
              var Y = G.getAttribute("id");
              if (Y && !this.childrenByName[Y]) {
                this.childrenByName[Y] = G;
              }
              var I = G.getAttribute("name");
              if (I && this.element.namespaceURI === IO.HTML && B.test(this.element.localName) && !this.childrenByName[I]) {
                this.childrenByName[Y] = G;
              }
            }
          }
        }
      }
    }
  });
  function sO0(A) {
    return function (B) {
      return B.localName === A;
    };
  }
  function o$5(A) {
    var B = eZ.toASCIILowerCase(A);
    if (B === A) {
      return sO0(A);
    }
    return function (Q) {
      if (Q.isHTML) {
        return Q.localName === B;
      } else {
        return Q.localName === A;
      }
    };
  }
  function t$5(A) {
    return function (B) {
      return B.namespaceURI === A;
    };
  }
  function e$5(A, B) {
    return function (Q) {
      return Q.namespaceURI === A && Q.localName === B;
    };
  }
  function Aw5(A) {
    return function (B) {
      return A.every(function (Q) {
        return B.classList.contains(Q);
      });
    };
  }
  function Bw5(A) {
    return function (B) {
      if (B.namespaceURI !== IO.HTML) {
        return false;
      }
      return B.getAttribute("name") === A;
    };
  }
}
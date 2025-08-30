(Qf7, rfB) => {
  rfB.exports = bI1;
  var qF = CX();
  var _w5 = Sd();
  var ifB = Qh1();
  var iv = c01();
  var xw5 = eO0();
  var vw5 = BR0();
  var vI1 = b01();
  var bw5 = ZR0();
  var fw5 = YR0();
  var hw5 = fI1();
  var gw5 = XfB();
  var uw5 = DfB();
  var mfB = kI1();
  var dfB = Hh1();
  var cfB = Wh1();
  var mw5 = zR0();
  var Uh1 = Zh1();
  var qR0 = Ch1();
  var dw5 = wR0();
  var J8 = vG();
  var i01 = ufB();
  var a01 = J8.NAMESPACE;
  var NR0 = ef1().isApiWritable;
  function bI1(A, B) {
    ifB.call(this);
    this.nodeType = qF.DOCUMENT_NODE;
    this.isHTML = A;
    this._address = B || "about:blank";
    this.readyState = "loading";
    this.implementation = new hw5(this);
    this.ownerDocument = null;
    this._contentType = A ? "text/html" : "application/xml";
    this.doctype = null;
    this.documentElement = null;
    this._templateDocCache = null;
    this._nodeIterators = null;
    this._nid = 1;
    this._nextnid = 2;
    this._nodes = [null, this];
    this.byId = Object.create(null);
    this.modclock = 0;
  }
  var cw5 = {
    event: "Event",
    customevent: "CustomEvent",
    uievent: "UIEvent",
    mouseevent: "MouseEvent"
  };
  var lw5 = {
    events: "event",
    htmlevents: "event",
    mouseevents: "mouseevent",
    mutationevents: "mutationevent",
    uievents: "uievent"
  };
  function n01(A, B, Q) {
    return {
      get: function () {
        var Z = A.call(this);
        if (Z) {
          return Z[B];
        }
        return Q;
      },
      set: function (Z) {
        var G = A.call(this);
        if (G) {
          G[B] = Z;
        }
      }
    };
  }
  function lfB(A, B) {
    var Q;
    var Z;
    var G;
    if (A === "") {
      A = null;
    }
    if (!Uh1.isValidQName(B)) {
      J8.InvalidCharacterError();
    }
    Q = null;
    Z = B;
    G = B.indexOf(":");
    if (G >= 0) {
      Q = B.substring(0, G);
      Z = B.substring(G + 1);
    }
    if (Q !== null && A === null) {
      J8.NamespaceError();
    }
    if (Q === "xml" && A !== a01.XML) {
      J8.NamespaceError();
    }
    if ((Q === "xmlns" || B === "xmlns") && A !== a01.XMLNS) {
      J8.NamespaceError();
    }
    if (A === a01.XMLNS && Q !== "xmlns" && B !== "xmlns") {
      J8.NamespaceError();
    }
    return {
      namespace: A,
      prefix: Q,
      localName: Z
    };
  }
  bI1.prototype = Object.create(ifB.prototype, {
    _setMutationHandler: {
      value: function (A) {
        this.mutationHandler = A;
      }
    },
    _dispatchRendererEvent: {
      value: function (A, B, Q) {
        var Z = this._nodes[A];
        if (!Z) {
          return;
        }
        Z._dispatchEvent(new vI1(B, Q), true);
      }
    },
    nodeName: {
      value: "#document"
    },
    nodeValue: {
      get: function () {
        return null;
      },
      set: function () {}
    },
    documentURI: {
      get: function () {
        return this._address;
      },
      set: J8.nyi
    },
    compatMode: {
      get: function () {
        if (this._quirks) {
          return "BackCompat";
        } else {
          return "CSS1Compat";
        }
      }
    },
    createTextNode: {
      value: function (A) {
        return new xw5(this, String(A));
      }
    },
    createComment: {
      value: function (A) {
        return new vw5(this, A);
      }
    },
    createDocumentFragment: {
      value: function () {
        return new bw5(this);
      }
    },
    createProcessingInstruction: {
      value: function (A, B) {
        if (!Uh1.isValidName(A) || B.indexOf("?>") !== -1) {
          J8.InvalidCharacterError();
        }
        return new fw5(this, A, B);
      }
    },
    createAttribute: {
      value: function (A) {
        A = String(A);
        if (!Uh1.isValidName(A)) {
          J8.InvalidCharacterError();
        }
        if (this.isHTML) {
          A = J8.toASCIILowerCase(A);
        }
        return new iv._Attr(null, A, null, null, "");
      }
    },
    createAttributeNS: {
      value: function (A, B) {
        A = A === null || A === undefined || A === "" ? null : String(A);
        B = String(B);
        var Q = lfB(A, B);
        return new iv._Attr(null, Q.localName, Q.prefix, Q.namespace, "");
      }
    },
    createElement: {
      value: function (A) {
        A = String(A);
        if (!Uh1.isValidName(A)) {
          J8.InvalidCharacterError();
        }
        if (this.isHTML) {
          if (/[A-Z]/.test(A)) {
            A = J8.toASCIILowerCase(A);
          }
          return qR0.createElement(this, A, null);
        } else if (this.contentType === "application/xhtml+xml") {
          return qR0.createElement(this, A, null);
        } else {
          return new iv(this, A, null, null);
        }
      },
      writable: NR0
    },
    createElementNS: {
      value: function (A, B) {
        A = A === null || A === undefined || A === "" ? null : String(A);
        B = String(B);
        var Q = lfB(A, B);
        return this._createElementNS(Q.localName, Q.namespace, Q.prefix);
      },
      writable: NR0
    },
    _createElementNS: {
      value: function (A, B, Q) {
        if (B === a01.HTML) {
          return qR0.createElement(this, A, Q);
        } else if (B === a01.SVG) {
          return dw5.createElement(this, A, Q);
        }
        return new iv(this, A, B, Q);
      }
    },
    createEvent: {
      value: function A(B) {
        B = B.toLowerCase();
        var Q = lw5[B] || B;
        var Z = mw5[cw5[Q]];
        if (Z) {
          var G = new Z();
          G._initialized = false;
          return G;
        } else {
          J8.NotSupportedError();
        }
      }
    },
    createTreeWalker: {
      value: function (A, B, Q) {
        if (!A) {
          throw new TypeError("root argument is required");
        }
        if (!(A instanceof qF)) {
          throw new TypeError("root not a node");
        }
        B = B === undefined ? mfB.SHOW_ALL : +B;
        Q = Q === undefined ? null : Q;
        return new gw5(A, B, Q);
      }
    },
    createNodeIterator: {
      value: function (A, B, Q) {
        if (!A) {
          throw new TypeError("root argument is required");
        }
        if (!(A instanceof qF)) {
          throw new TypeError("root not a node");
        }
        B = B === undefined ? mfB.SHOW_ALL : +B;
        Q = Q === undefined ? null : Q;
        return new uw5(A, B, Q);
      }
    },
    _attachNodeIterator: {
      value: function (A) {
        if (!this._nodeIterators) {
          this._nodeIterators = [];
        }
        this._nodeIterators.push(A);
      }
    },
    _detachNodeIterator: {
      value: function (A) {
        var B = this._nodeIterators.indexOf(A);
        this._nodeIterators.splice(B, 1);
      }
    },
    _preremoveNodeIterators: {
      value: function (A) {
        if (this._nodeIterators) {
          this._nodeIterators.forEach(function (B) {
            B._preremove(A);
          });
        }
      }
    },
    _updateDocTypeElement: {
      value: function A() {
        this.doctype = this.documentElement = null;
        for (var B = this.firstChild; B !== null; B = B.nextSibling) {
          if (B.nodeType === qF.DOCUMENT_TYPE_NODE) {
            this.doctype = B;
          } else if (B.nodeType === qF.ELEMENT_NODE) {
            this.documentElement = B;
          }
        }
      }
    },
    insertBefore: {
      value: function A(B, Q) {
        qF.prototype.insertBefore.call(this, B, Q);
        this._updateDocTypeElement();
        return B;
      }
    },
    replaceChild: {
      value: function A(B, Q) {
        qF.prototype.replaceChild.call(this, B, Q);
        this._updateDocTypeElement();
        return Q;
      }
    },
    removeChild: {
      value: function A(B) {
        qF.prototype.removeChild.call(this, B);
        this._updateDocTypeElement();
        return B;
      }
    },
    getElementById: {
      value: function (A) {
        var B = this.byId[A];
        if (!B) {
          return null;
        }
        if (B instanceof NS) {
          return B.getFirst();
        }
        return B;
      }
    },
    _hasMultipleElementsWithId: {
      value: function (A) {
        return this.byId[A] instanceof NS;
      }
    },
    getElementsByName: {
      value: iv.prototype.getElementsByName
    },
    getElementsByTagName: {
      value: iv.prototype.getElementsByTagName
    },
    getElementsByTagNameNS: {
      value: iv.prototype.getElementsByTagNameNS
    },
    getElementsByClassName: {
      value: iv.prototype.getElementsByClassName
    },
    adoptNode: {
      value: function A(B) {
        if (B.nodeType === qF.DOCUMENT_NODE) {
          J8.NotSupportedError();
        }
        if (B.nodeType === qF.ATTRIBUTE_NODE) {
          return B;
        }
        if (B.parentNode) {
          B.parentNode.removeChild(B);
        }
        if (B.ownerDocument !== this) {
          sfB(B, this);
        }
        return B;
      }
    },
    importNode: {
      value: function A(B, Q) {
        return this.adoptNode(B.cloneNode(Q));
      },
      writable: NR0
    },
    origin: {
      get: function A() {
        return null;
      }
    },
    characterSet: {
      get: function A() {
        return "UTF-8";
      }
    },
    contentType: {
      get: function A() {
        return this._contentType;
      }
    },
    URL: {
      get: function A() {
        return this._address;
      }
    },
    domain: {
      get: J8.nyi,
      set: J8.nyi
    },
    referrer: {
      get: J8.nyi
    },
    cookie: {
      get: J8.nyi,
      set: J8.nyi
    },
    lastModified: {
      get: J8.nyi
    },
    location: {
      get: function () {
        if (this.defaultView) {
          return this.defaultView.location;
        } else {
          return null;
        }
      },
      set: J8.nyi
    },
    _titleElement: {
      get: function () {
        return this.getElementsByTagName("title").item(0) || null;
      }
    },
    title: {
      get: function () {
        var A = this._titleElement;
        var B = A ? A.textContent : "";
        return B.replace(/[ \t\n\r\f]+/g, " ").replace(/(^ )|( $)/g, "");
      },
      set: function (A) {
        var B = this._titleElement;
        var Q = this.head;
        if (!B && !Q) {
          return;
        }
        if (!B) {
          B = this.createElement("title");
          Q.appendChild(B);
        }
        B.textContent = A;
      }
    },
    dir: n01(function () {
      var A = this.documentElement;
      if (A && A.tagName === "HTML") {
        return A;
      }
    }, "dir", ""),
    fgColor: n01(function () {
      return this.body;
    }, "text", ""),
    linkColor: n01(function () {
      return this.body;
    }, "link", ""),
    vlinkColor: n01(function () {
      return this.body;
    }, "vLink", ""),
    alinkColor: n01(function () {
      return this.body;
    }, "aLink", ""),
    bgColor: n01(function () {
      return this.body;
    }, "bgColor", ""),
    charset: {
      get: function () {
        return this.characterSet;
      }
    },
    inputEncoding: {
      get: function () {
        return this.characterSet;
      }
    },
    scrollingElement: {
      get: function () {
        if (this._quirks) {
          return this.body;
        } else {
          return this.documentElement;
        }
      }
    },
    body: {
      get: function () {
        return pfB(this.documentElement, "body");
      },
      set: J8.nyi
    },
    head: {
      get: function () {
        return pfB(this.documentElement, "head");
      }
    },
    images: {
      get: J8.nyi
    },
    embeds: {
      get: J8.nyi
    },
    plugins: {
      get: J8.nyi
    },
    links: {
      get: J8.nyi
    },
    forms: {
      get: J8.nyi
    },
    scripts: {
      get: J8.nyi
    },
    applets: {
      get: function () {
        return [];
      }
    },
    activeElement: {
      get: function () {
        return null;
      }
    },
    innerHTML: {
      get: function () {
        return this.serialize();
      },
      set: J8.nyi
    },
    outerHTML: {
      get: function () {
        return this.serialize();
      },
      set: J8.nyi
    },
    write: {
      value: function (A) {
        if (!this.isHTML) {
          J8.InvalidStateError();
        }
        if (!this._parser) {
          return;
        }
        if (!this._parser) ;
        var B = arguments.join("");
        this._parser.parse(B);
      }
    },
    writeln: {
      value: function A(B) {
        this.write(`${Array.prototype.join.call(arguments, "")}
`);
      }
    },
    open: {
      value: function () {
        this.documentElement = null;
      }
    },
    close: {
      value: function () {
        this.readyState = "interactive";
        this._dispatchEvent(new vI1("readystatechange"), true);
        this._dispatchEvent(new vI1("DOMContentLoaded"), true);
        this.readyState = "complete";
        this._dispatchEvent(new vI1("readystatechange"), true);
        if (this.defaultView) {
          this.defaultView._dispatchEvent(new vI1("load"), true);
        }
      }
    },
    clone: {
      value: function A() {
        var B = new bI1(this.isHTML, this._address);
        B._quirks = this._quirks;
        B._contentType = this._contentType;
        return B;
      }
    },
    cloneNode: {
      value: function A(B) {
        var Q = qF.prototype.cloneNode.call(this, false);
        if (B) {
          for (var Z = this.firstChild; Z !== null; Z = Z.nextSibling) {
            Q._appendChild(Q.importNode(Z, true));
          }
        }
        Q._updateDocTypeElement();
        return Q;
      }
    },
    isEqual: {
      value: function A(B) {
        return true;
      }
    },
    mutateValue: {
      value: function (A) {
        if (this.mutationHandler) {
          this.mutationHandler({
            type: i01.VALUE,
            target: A,
            data: A.data
          });
        }
      }
    },
    mutateAttr: {
      value: function (A, B) {
        if (this.mutationHandler) {
          this.mutationHandler({
            type: i01.ATTR,
            target: A.ownerElement,
            attr: A
          });
        }
      }
    },
    mutateRemoveAttr: {
      value: function (A) {
        if (this.mutationHandler) {
          this.mutationHandler({
            type: i01.REMOVE_ATTR,
            target: A.ownerElement,
            attr: A
          });
        }
      }
    },
    mutateRemove: {
      value: function (A) {
        if (this.mutationHandler) {
          this.mutationHandler({
            type: i01.REMOVE,
            target: A.parentNode,
            node: A
          });
        }
        afB(A);
      }
    },
    mutateInsert: {
      value: function (A) {
        nfB(A);
        if (this.mutationHandler) {
          this.mutationHandler({
            type: i01.INSERT,
            target: A.parentNode,
            node: A
          });
        }
      }
    },
    mutateMove: {
      value: function (A) {
        if (this.mutationHandler) {
          this.mutationHandler({
            type: i01.MOVE,
            target: A
          });
        }
      }
    },
    addId: {
      value: function A(B, Q) {
        var Z = this.byId[B];
        if (!Z) {
          this.byId[B] = Q;
        } else {
          if (!(Z instanceof NS)) {
            Z = new NS(Z);
            this.byId[B] = Z;
          }
          Z.add(Q);
        }
      }
    },
    delId: {
      value: function A(B, Q) {
        var Z = this.byId[B];
        J8.assert(Z);
        if (Z instanceof NS) {
          Z.del(Q);
          if (Z.length === 1) {
            this.byId[B] = Z.downgrade();
          }
        } else {
          this.byId[B] = undefined;
        }
      }
    },
    _resolve: {
      value: function (A) {
        return new dfB(this._documentBaseURL).resolve(A);
      }
    },
    _documentBaseURL: {
      get: function () {
        var A = this._address;
        if (A === "about:blank") {
          A = "/";
        }
        var B = this.querySelector("base[href]");
        if (B) {
          return new dfB(A).resolve(B.getAttribute("href"));
        }
        return A;
      }
    },
    _templateDoc: {
      get: function () {
        if (!this._templateDocCache) {
          var A = new bI1(this.isHTML, this._address);
          this._templateDocCache = A._templateDocCache = A;
        }
        return this._templateDocCache;
      }
    },
    querySelector: {
      value: function (A) {
        return cfB(A, this)[0];
      }
    },
    querySelectorAll: {
      value: function (A) {
        var B = cfB(A, this);
        if (B.item) {
          return B;
        } else {
          return new _w5(B);
        }
      }
    }
  });
  var pw5 = ["abort", "canplay", "canplaythrough", "change", "click", "contextmenu", "cuechange", "dblclick", "drag", "dragend", "dragenter", "dragleave", "dragover", "dragstart", "drop", "durationchange", "emptied", "ended", "input", "invalid", "keydown", "keypress", "keyup", "loadeddata", "loadedmetadata", "loadstart", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "mousewheel", "pause", "play", "playing", "progress", "ratechange", "readystatechange", "reset", "seeked", "seeking", "select", "show", "stalled", "submit", "suspend", "timeupdate", "volumechange", "waiting", "blur", "error", "focus", "load", "scroll"];
  pw5.forEach(function (A) {
    Object.defineProperty(bI1.prototype, "on" + A, {
      get: function () {
        return this._getEventHandler(A);
      },
      set: function (B) {
        this._setEventHandler(A, B);
      }
    });
  });
  function pfB(A, B) {
    if (A && A.isHTML) {
      for (var Q = A.firstChild; Q !== null; Q = Q.nextSibling) {
        if (Q.nodeType === qF.ELEMENT_NODE && Q.localName === B && Q.namespaceURI === a01.HTML) {
          return Q;
        }
      }
    }
    return null;
  }
  function iw5(A) {
    A._nid = A.ownerDocument._nextnid++;
    A.ownerDocument._nodes[A._nid] = A;
    if (A.nodeType === qF.ELEMENT_NODE) {
      var B = A.getAttribute("id");
      if (B) {
        A.ownerDocument.addId(B, A);
      }
      if (A._roothook) {
        A._roothook();
      }
    }
  }
  function nw5(A) {
    if (A.nodeType === qF.ELEMENT_NODE) {
      var B = A.getAttribute("id");
      if (B) {
        A.ownerDocument.delId(B, A);
      }
    }
    A.ownerDocument._nodes[A._nid] = undefined;
    A._nid = undefined;
  }
  function nfB(A) {
    iw5(A);
    if (A.nodeType === qF.ELEMENT_NODE) {
      for (var B = A.firstChild; B !== null; B = B.nextSibling) {
        nfB(B);
      }
    }
  }
  function afB(A) {
    nw5(A);
    for (var B = A.firstChild; B !== null; B = B.nextSibling) {
      afB(B);
    }
  }
  function sfB(A, B) {
    A.ownerDocument = B;
    A._lastModTime = undefined;
    if (Object.prototype.hasOwnProperty.call(A, "_tagName")) {
      A._tagName = undefined;
    }
    for (var Q = A.firstChild; Q !== null; Q = Q.nextSibling) {
      sfB(Q, B);
    }
  }
  function NS(A) {
    this.nodes = Object.create(null);
    this.nodes[A._nid] = A;
    this.length = 1;
    this.firstNode = undefined;
  }
  NS.prototype.add = function (A) {
    if (!this.nodes[A._nid]) {
      this.nodes[A._nid] = A;
      this.length++;
      this.firstNode = undefined;
    }
  };
  NS.prototype.del = function (A) {
    if (this.nodes[A._nid]) {
      delete this.nodes[A._nid];
      this.length--;
      this.firstNode = undefined;
    }
  };
  NS.prototype.getFirst = function () {
    if (!this.firstNode) {
      var A;
      for (A in this.nodes) {
        if (this.firstNode === undefined || this.firstNode.compareDocumentPosition(this.nodes[A]) & qF.DOCUMENT_POSITION_PRECEDING) {
          this.firstNode = this.nodes[A];
        }
      }
    }
    return this.firstNode;
  };
  NS.prototype.downgrade = function () {
    if (this.length === 1) {
      var A;
      for (A in this.nodes) {
        return this.nodes[A];
      }
    }
    return this;
  };
}
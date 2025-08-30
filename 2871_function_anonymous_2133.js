bC5 => {
  var jC5 = QI1();
  var yC5 = uM0();
  var ikB = fkB();
  var skB = pkB();
  var kC5 = yC5.DOMImplementation;
  var nkB = jC5.NAMESPACE;
  var _C5 = skB.ParseError;
  var xC5 = skB.XMLReader;
  function rkB(A) {
    return A.replace(/\r[\n\u0085]/g, `
`).replace(/[\r\u0085\u2028]/g, `
`);
  }
  function okB(A) {
    this.options = A || {
      locator: {}
    };
  }
  okB.prototype.parseFromString = function (A, B) {
    var Q = this.options;
    var Z = new xC5();
    var G = Q.domBuilder || new KI1();
    var Y = Q.errorHandler;
    var I = Q.locator;
    var W = Q.xmlns || {};
    var J = /\/x?html?$/.test(B);
    var X = J ? ikB.HTML_ENTITIES : ikB.XML_ENTITIES;
    if (I) {
      G.setDocumentLocator(I);
    }
    Z.errorHandler = vC5(Y, G, I);
    Z.domBuilder = Q.domBuilder || G;
    if (J) {
      W[""] = nkB.HTML;
    }
    W.xml = W.xml || nkB.XML;
    var F = Q.normalizeLineEndings || rkB;
    if (A && typeof A === "string") {
      Z.parse(F(A), W, X);
    } else {
      Z.errorHandler.error("invalid doc source");
    }
    return G.doc;
  };
  function vC5(A, B, Q) {
    if (!A) {
      if (B instanceof KI1) {
        return B;
      }
      A = B;
    }
    var Z = {};
    var G = A instanceof Function;
    Q = Q || {};
    function Y(I) {
      var W = A[I];
      if (!W && G) {
        W = A.length == 2 ? function (J) {
          A(I, J);
        } : A;
      }
      Z[I] = W && function (J) {
        W("[xmldom " + I + "]\t" + J + dM0(Q));
      } || function () {};
    }
    Y("warning");
    Y("error");
    Y("fatalError");
    return Z;
  }
  function KI1() {
    this.cdata = false;
  }
  function L01(A, B) {
    B.lineNumber = A.lineNumber;
    B.columnNumber = A.columnNumber;
  }
  KI1.prototype = {
    startDocument: function () {
      this.doc = new kC5().createDocument(null, null, null);
      if (this.locator) {
        this.doc.documentURI = this.locator.systemId;
      }
    },
    startElement: function (A, B, Q, Z) {
      var G = this.doc;
      var Y = G.createElementNS(A, Q || B);
      var I = Z.length;
      qf1(this, Y);
      this.currentElement = Y;
      if (this.locator) {
        L01(this.locator, Y);
      }
      for (var W = 0; W < I; W++) {
        var A = Z.getURI(W);
        var J = Z.getValue(W);
        var Q = Z.getQName(W);
        var X = G.createAttributeNS(A, Q);
        if (this.locator) {
          L01(Z.getLocator(W), X);
        }
        X.value = X.nodeValue = J;
        Y.setAttributeNode(X);
      }
    },
    endElement: function (A, B, Q) {
      var Z = this.currentElement;
      var G = Z.tagName;
      this.currentElement = Z.parentNode;
    },
    startPrefixMapping: function (A, B) {},
    endPrefixMapping: function (A) {},
    processingInstruction: function (A, B) {
      var Q = this.doc.createProcessingInstruction(A, B);
      if (this.locator) {
        L01(this.locator, Q);
      }
      qf1(this, Q);
    },
    ignorableWhitespace: function (A, B, Q) {},
    characters: function (A, B, Q) {
      A = akB.apply(this, arguments);
      if (A) {
        if (this.cdata) {
          var Z = this.doc.createCDATASection(A);
        } else {
          var Z = this.doc.createTextNode(A);
        }
        if (this.currentElement) {
          this.currentElement.appendChild(Z);
        } else if (/^\s*$/.test(A)) {
          this.doc.appendChild(Z);
        }
        if (this.locator) {
          L01(this.locator, Z);
        }
      }
    },
    skippedEntity: function (A) {},
    endDocument: function () {
      this.doc.normalize();
    },
    setDocumentLocator: function (A) {
      if (this.locator = A) {
        A.lineNumber = 0;
      }
    },
    comment: function (A, B, Q) {
      A = akB.apply(this, arguments);
      var Z = this.doc.createComment(A);
      if (this.locator) {
        L01(this.locator, Z);
      }
      qf1(this, Z);
    },
    startCDATA: function () {
      this.cdata = true;
    },
    endCDATA: function () {
      this.cdata = false;
    },
    startDTD: function (A, B, Q) {
      var Z = this.doc.implementation;
      if (Z && Z.createDocumentType) {
        var G = Z.createDocumentType(A, B, Q);
        if (this.locator) {
          L01(this.locator, G);
        }
        qf1(this, G);
        this.doc.doctype = G;
      }
    },
    warning: function (A) {
      console.warn("[xmldom warning]\t" + A, dM0(this.locator));
    },
    error: function (A) {
      console.error("[xmldom error]\t" + A, dM0(this.locator));
    },
    fatalError: function (A) {
      throw new _C5(A, this.locator);
    }
  };
  function dM0(A) {
    if (A) {
      return `
@${A.systemId || ""}#[line:${A.lineNumber},col:${A.columnNumber}]`;
    }
  }
  function akB(A, B, Q) {
    if (typeof A == "string") {
      return A.substr(B, Q);
    } else {
      if (A.length >= B + Q || B) {
        return new java.lang.String(A, B, Q) + "";
      }
      return A;
    }
  }
  "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function (A) {
    KI1.prototype[A] = function () {
      return null;
    };
  });
  function qf1(A, B) {
    if (!A.currentElement) {
      A.doc.appendChild(B);
    } else {
      A.currentElement.appendChild(B);
    }
  }
  bC5.__DOMHandler = KI1;
  bC5.normalizeLineEndings = rkB;
  bC5.DOMParser = okB;
}
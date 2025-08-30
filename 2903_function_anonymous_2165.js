(VxB, KxB) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W;
    ({
      isPlainObject: W
    } = QO());
    Q = lM0();
    B = z_B();
    G = XD();
    A = wY();
    I = nM0();
    Y = bf1();
    KxB.exports = Z = function () {
      class J extends G {
        constructor(X) {
          super(null);
          this.name = "#document";
          this.type = A.Document;
          this.documentURI = null;
          this.domConfig = new B();
          X ||= {};
          if (!X.writer) {
            X.writer = new Y();
          }
          this.options = X;
          this.stringify = new I(X);
        }
        end(X) {
          var F = {};
          if (!X) {
            X = this.options.writer;
          } else if (W(X)) {
            F = X;
            X = this.options.writer;
          }
          return X.document(this, X.filterOptions(F));
        }
        toString(X) {
          return this.options.writer.document(this, this.options.writer.filterOptions(X));
        }
        createElement(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createDocumentFragment() {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createTextNode(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createComment(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createCDATASection(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createProcessingInstruction(X, F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createAttribute(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createEntityReference(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementsByTagName(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        importNode(X, F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createElementNS(X, F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createAttributeNS(X, F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementsByTagNameNS(X, F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementById(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        adoptNode(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        normalizeDocument() {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        renameNode(X, F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementsByClassName(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createEvent(X) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createRange() {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createNodeIterator(X, F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        createTreeWalker(X, F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      }
      Object.defineProperty(J.prototype, "implementation", {
        value: new Q()
      });
      Object.defineProperty(J.prototype, "doctype", {
        get: function () {
          var X;
          var F;
          var V;
          var K;
          K = this.children;
          F = 0;
          V = K.length;
          for (; F < V; F++) {
            X = K[F];
            if (X.type === A.DocType) {
              return X;
            }
          }
          return null;
        }
      });
      Object.defineProperty(J.prototype, "documentElement", {
        get: function () {
          return this.rootObject || null;
        }
      });
      Object.defineProperty(J.prototype, "inputEncoding", {
        get: function () {
          return null;
        }
      });
      Object.defineProperty(J.prototype, "strictErrorChecking", {
        get: function () {
          return false;
        }
      });
      Object.defineProperty(J.prototype, "xmlEncoding", {
        get: function () {
          if (this.children.length !== 0 && this.children[0].type === A.Declaration) {
            return this.children[0].encoding;
          } else {
            return null;
          }
        }
      });
      Object.defineProperty(J.prototype, "xmlStandalone", {
        get: function () {
          if (this.children.length !== 0 && this.children[0].type === A.Declaration) {
            return this.children[0].standalone === "yes";
          } else {
            return false;
          }
        }
      });
      Object.defineProperty(J.prototype, "xmlVersion", {
        get: function () {
          if (this.children.length !== 0 && this.children[0].type === A.Declaration) {
            return this.children[0].version;
          } else {
            return "1.0";
          }
        }
      });
      Object.defineProperty(J.prototype, "URL", {
        get: function () {
          return this.documentURI;
        }
      });
      Object.defineProperty(J.prototype, "origin", {
        get: function () {
          return null;
        }
      });
      Object.defineProperty(J.prototype, "compatMode", {
        get: function () {
          return null;
        }
      });
      Object.defineProperty(J.prototype, "characterSet", {
        get: function () {
          return null;
        }
      });
      Object.defineProperty(J.prototype, "contentType", {
        get: function () {
          return null;
        }
      });
      return J;
    }.call(this);
  }).call(VxB);
}
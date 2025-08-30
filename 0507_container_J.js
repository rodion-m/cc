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
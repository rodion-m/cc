(U_B, E_B) => {
  (function () {
    var A;
    var B;
    var Q;
    A = wY();
    Q = XD();
    E_B.exports = B = function () {
      class Z {
        constructor(G, Y, I) {
          this.parent = G;
          if (this.parent) {
            this.options = this.parent.options;
            this.stringify = this.parent.stringify;
          }
          if (Y == null) {
            throw new Error("Missing attribute name. " + this.debugInfo(Y));
          }
          this.name = this.stringify.name(Y);
          this.value = this.stringify.attValue(I);
          this.type = A.Attribute;
          this.isId = false;
          this.schemaTypeInfo = null;
        }
        clone() {
          return Object.create(this);
        }
        toString(G) {
          return this.options.writer.attribute(this, this.options.writer.filterOptions(G));
        }
        debugInfo(G) {
          G = G || this.name;
          if (G == null) {
            return "parent: <" + this.parent.name + ">";
          } else {
            return "attribute: {" + G + "}, parent: <" + this.parent.name + ">";
          }
        }
        isEqualNode(G) {
          if (G.namespaceURI !== this.namespaceURI) {
            return false;
          }
          if (G.prefix !== this.prefix) {
            return false;
          }
          if (G.localName !== this.localName) {
            return false;
          }
          if (G.value !== this.value) {
            return false;
          }
          return true;
        }
      }
      Object.defineProperty(Z.prototype, "nodeType", {
        get: function () {
          return this.type;
        }
      });
      Object.defineProperty(Z.prototype, "ownerElement", {
        get: function () {
          return this.parent;
        }
      });
      Object.defineProperty(Z.prototype, "textContent", {
        get: function () {
          return this.value;
        },
        set: function (G) {
          return this.value = G || "";
        }
      });
      Object.defineProperty(Z.prototype, "namespaceURI", {
        get: function () {
          return "";
        }
      });
      Object.defineProperty(Z.prototype, "prefix", {
        get: function () {
          return "";
        }
      });
      Object.defineProperty(Z.prototype, "localName", {
        get: function () {
          return this.name;
        }
      });
      Object.defineProperty(Z.prototype, "specified", {
        get: function () {
          return true;
        }
      });
      return Z;
    }.call(this);
  }).call(U_B);
}
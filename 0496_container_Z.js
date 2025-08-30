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
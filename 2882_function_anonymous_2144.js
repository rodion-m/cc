(q_B, N_B) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J = {}.hasOwnProperty;
    ({
      isObject: W,
      isFunction: I,
      getValue: Y
    } = QO());
    G = XD();
    A = wY();
    B = pM0();
    Z = Lf1();
    N_B.exports = Q = function () {
      class X extends G {
        constructor(F, V, K) {
          var H;
          var z;
          var D;
          var C;
          super(F);
          if (V == null) {
            throw new Error("Missing element name. " + this.debugInfo());
          }
          this.name = this.stringify.name(V);
          this.type = A.Element;
          this.attribs = {};
          this.schemaTypeInfo = null;
          if (K != null) {
            this.attribute(K);
          }
          if (F.type === A.Document) {
            this.isRoot = true;
            this.documentObject = F;
            F.rootObject = this;
            if (F.children) {
              C = F.children;
              z = 0;
              D = C.length;
              for (; z < D; z++) {
                H = C[z];
                if (H.type === A.DocType) {
                  H.name = this.name;
                  break;
                }
              }
            }
          }
        }
        clone() {
          var F;
          var V;
          var K;
          var H;
          K = Object.create(this);
          if (K.isRoot) {
            K.documentObject = null;
          }
          K.attribs = {};
          H = this.attribs;
          for (V in H) {
            if (!J.call(H, V)) {
              continue;
            }
            F = H[V];
            K.attribs[V] = F.clone();
          }
          K.children = [];
          this.children.forEach(function (z) {
            var D = z.clone();
            D.parent = K;
            return K.children.push(D);
          });
          return K;
        }
        attribute(F, V) {
          var K;
          var H;
          if (F != null) {
            F = Y(F);
          }
          if (W(F)) {
            for (K in F) {
              if (!J.call(F, K)) {
                continue;
              }
              H = F[K];
              this.attribute(K, H);
            }
          } else {
            if (I(V)) {
              V = V.apply();
            }
            if (this.options.keepNullAttributes && V == null) {
              this.attribs[F] = new B(this, F, "");
            } else if (V != null) {
              this.attribs[F] = new B(this, F, V);
            }
          }
          return this;
        }
        removeAttribute(F) {
          var V;
          var K;
          var H;
          if (F == null) {
            throw new Error("Missing attribute name. " + this.debugInfo());
          }
          F = Y(F);
          if (Array.isArray(F)) {
            K = 0;
            H = F.length;
            for (; K < H; K++) {
              V = F[K];
              delete this.attribs[V];
            }
          } else {
            delete this.attribs[F];
          }
          return this;
        }
        toString(F) {
          return this.options.writer.element(this, this.options.writer.filterOptions(F));
        }
        att(F, V) {
          return this.attribute(F, V);
        }
        a(F, V) {
          return this.attribute(F, V);
        }
        getAttribute(F) {
          if (this.attribs.hasOwnProperty(F)) {
            return this.attribs[F].value;
          } else {
            return null;
          }
        }
        setAttribute(F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getAttributeNode(F) {
          if (this.attribs.hasOwnProperty(F)) {
            return this.attribs[F];
          } else {
            return null;
          }
        }
        setAttributeNode(F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        removeAttributeNode(F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementsByTagName(F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getAttributeNS(F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        setAttributeNS(F, V, K) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        removeAttributeNS(F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getAttributeNodeNS(F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        setAttributeNodeNS(F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementsByTagNameNS(F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        hasAttribute(F) {
          return this.attribs.hasOwnProperty(F);
        }
        hasAttributeNS(F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        setIdAttribute(F, V) {
          if (this.attribs.hasOwnProperty(F)) {
            return this.attribs[F].isId;
          } else {
            return V;
          }
        }
        setIdAttributeNS(F, V, K) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        setIdAttributeNode(F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementsByTagName(F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementsByTagNameNS(F, V) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getElementsByClassName(F) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        isEqualNode(F) {
          var V;
          var K;
          var H;
          if (!super.isEqualNode(F)) {
            return false;
          }
          if (F.namespaceURI !== this.namespaceURI) {
            return false;
          }
          if (F.prefix !== this.prefix) {
            return false;
          }
          if (F.localName !== this.localName) {
            return false;
          }
          if (F.attribs.length !== this.attribs.length) {
            return false;
          }
          V = K = 0;
          H = this.attribs.length - 1;
          for (; H >= 0 ? K <= H : K >= H; V = H >= 0 ? ++K : --K) {
            if (!this.attribs[V].isEqualNode(F.attribs[V])) {
              return false;
            }
          }
          return true;
        }
      }
      Object.defineProperty(X.prototype, "tagName", {
        get: function () {
          return this.name;
        }
      });
      Object.defineProperty(X.prototype, "namespaceURI", {
        get: function () {
          return "";
        }
      });
      Object.defineProperty(X.prototype, "prefix", {
        get: function () {
          return "";
        }
      });
      Object.defineProperty(X.prototype, "localName", {
        get: function () {
          return this.name;
        }
      });
      Object.defineProperty(X.prototype, "id", {
        get: function () {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      });
      Object.defineProperty(X.prototype, "className", {
        get: function () {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      });
      Object.defineProperty(X.prototype, "classList", {
        get: function () {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      });
      Object.defineProperty(X.prototype, "attributes", {
        get: function () {
          if (!this.attributeMap || !this.attributeMap.nodes) {
            this.attributeMap = new Z(this.attribs);
          }
          return this.attributeMap;
        }
      });
      return X;
    }.call(this);
  }).call(q_B);
}
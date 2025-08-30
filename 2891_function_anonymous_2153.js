(g_B, u_B) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J;
    ({
      isObject: J
    } = QO());
    W = XD();
    A = wY();
    B = Pf1();
    Z = Sf1();
    Q = jf1();
    G = yf1();
    I = Lf1();
    u_B.exports = Y = function () {
      class X extends W {
        constructor(F, V, K) {
          var H;
          var z;
          var D;
          var C;
          super(F);
          this.type = A.DocType;
          if (F.children) {
            C = F.children;
            z = 0;
            D = C.length;
            for (; z < D; z++) {
              H = C[z];
              if (H.type === A.Element) {
                this.name = H.name;
                break;
              }
            }
          }
          this.documentObject = F;
          if (J(V)) {
            ({
              pubID: V,
              sysID: K
            } = V);
          }
          if (K == null) {
            [K, V] = [V, K];
          }
          if (V != null) {
            this.pubID = this.stringify.dtdPubID(V);
          }
          if (K != null) {
            this.sysID = this.stringify.dtdSysID(K);
          }
        }
        element(F, V) {
          var K = new Q(this, F, V);
          this.children.push(K);
          return this;
        }
        attList(F, V, K, H, z) {
          var D = new B(this, F, V, K, H, z);
          this.children.push(D);
          return this;
        }
        entity(F, V) {
          var K = new Z(this, false, F, V);
          this.children.push(K);
          return this;
        }
        pEntity(F, V) {
          var K = new Z(this, true, F, V);
          this.children.push(K);
          return this;
        }
        notation(F, V) {
          var K = new G(this, F, V);
          this.children.push(K);
          return this;
        }
        toString(F) {
          return this.options.writer.docType(this, this.options.writer.filterOptions(F));
        }
        ele(F, V) {
          return this.element(F, V);
        }
        att(F, V, K, H, z) {
          return this.attList(F, V, K, H, z);
        }
        ent(F, V) {
          return this.entity(F, V);
        }
        pent(F, V) {
          return this.pEntity(F, V);
        }
        not(F, V) {
          return this.notation(F, V);
        }
        up() {
          return this.root() || this.documentObject;
        }
        isEqualNode(F) {
          if (!super.isEqualNode(F)) {
            return false;
          }
          if (F.name !== this.name) {
            return false;
          }
          if (F.publicId !== this.publicId) {
            return false;
          }
          if (F.systemId !== this.systemId) {
            return false;
          }
          return true;
        }
      }
      Object.defineProperty(X.prototype, "entities", {
        get: function () {
          var F;
          var V;
          var K;
          var H;
          var z;
          H = {};
          z = this.children;
          V = 0;
          K = z.length;
          for (; V < K; V++) {
            F = z[V];
            if (F.type === A.EntityDeclaration && !F.pe) {
              H[F.name] = F;
            }
          }
          return new I(H);
        }
      });
      Object.defineProperty(X.prototype, "notations", {
        get: function () {
          var F;
          var V;
          var K;
          var H;
          var z;
          H = {};
          z = this.children;
          V = 0;
          K = z.length;
          for (; V < K; V++) {
            F = z[V];
            if (F.type === A.NotationDeclaration) {
              H[F.name] = F;
            }
          }
          return new I(H);
        }
      });
      Object.defineProperty(X.prototype, "publicId", {
        get: function () {
          return this.pubID;
        }
      });
      Object.defineProperty(X.prototype, "systemId", {
        get: function () {
          return this.sysID;
        }
      });
      Object.defineProperty(X.prototype, "internalSubset", {
        get: function () {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      });
      return X;
    }.call(this);
  }).call(g_B);
}
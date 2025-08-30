(JK8, IwA) => {
  var {
    defineProperty: PC1,
    getOwnPropertyDescriptor: j$9,
    getOwnPropertyNames: y$9
  } = Object;
  var k$9 = Object.prototype.hasOwnProperty;
  var SC1 = (A, B) => PC1(A, "name", {
    value: B,
    configurable: true
  });
  var _$9 = (A, B) => {
    for (var Q in B) {
      PC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var x$9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of y$9(B)) {
        if (!k$9.call(A, G) && G !== Q) {
          PC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = j$9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var v$9 = A => x$9(PC1({}, "__esModule", {
    value: true
  }), A);
  var QwA = {};
  _$9(QwA, {
    XmlNode: () => b$9,
    XmlText: () => YwA
  });
  IwA.exports = v$9(QwA);
  function ZwA(A) {
    return A.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  SC1(ZwA, "escapeAttribute");
  function GwA(A) {
    return A.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#x0D;").replace(/\n/g, "&#x0A;").replace(/\u0085/g, "&#x85;").replace(/\u2028/, "&#x2028;");
  }
  SC1(GwA, "escapeElement");
  var YwA = class {
    constructor(A) {
      this.value = A;
    }
    static {
      SC1(this, "XmlText");
    }
    toString() {
      return GwA("" + this.value);
    }
  };
  var b$9 = class A {
    constructor(B, Q = []) {
      this.name = B;
      this.children = Q;
    }
    static {
      SC1(this, "XmlNode");
    }
    attributes = {};
    static of(B, Q, Z) {
      let G = new A(B);
      if (Q !== undefined) {
        G.addChildNode(new YwA(Q));
      }
      if (Z !== undefined) {
        G.withName(Z);
      }
      return G;
    }
    withName(B) {
      this.name = B;
      return this;
    }
    addAttribute(B, Q) {
      this.attributes[B] = Q;
      return this;
    }
    addChildNode(B) {
      this.children.push(B);
      return this;
    }
    removeAttribute(B) {
      delete this.attributes[B];
      return this;
    }
    n(B) {
      this.name = B;
      return this;
    }
    c(B) {
      this.children.push(B);
      return this;
    }
    a(B, Q) {
      if (Q != null) {
        this.attributes[B] = Q;
      }
      return this;
    }
    cc(B, Q, Z = Q) {
      if (B[Q] != null) {
        let G = A.of(Q, B[Q]).withName(Z);
        this.c(G);
      }
    }
    l(B, Q, Z, G) {
      if (B[Q] != null) {
        G().map(I => {
          I.withName(Z);
          this.c(I);
        });
      }
    }
    lc(B, Q, Z, G) {
      if (B[Q] != null) {
        let Y = G();
        let I = new A(Z);
        Y.map(W => {
          I.c(W);
        });
        this.c(I);
      }
    }
    toString() {
      let B = Boolean(this.children.length);
      let Q = `<${this.name}`;
      let Z = this.attributes;
      for (let G of Object.keys(Z)) {
        let Y = Z[G];
        if (Y != null) {
          Q += ` ${G}="${ZwA("" + Y)}"`;
        }
      }
      return Q += !B ? "/>" : `>${this.children.map(G => G.toString()).join("")}</${this.name}>`;
    }
  };
}
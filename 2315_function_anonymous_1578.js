Vx => {
  var Cw = Vx && Vx.__classPrivateFieldGet || function (A, B, Q, Z) {
    if (Q === "a" && !Z) {
      throw new TypeError("Private accessor was defined without a getter");
    }
    if (typeof B === "function" ? A !== B || !Z : !B.has(A)) {
      throw new TypeError("Cannot read private member from an object whose class did not declare it");
    }
    if (Q === "m") {
      return Z;
    } else if (Q === "a") {
      return Z.call(A);
    } else if (Z) {
      return Z.value;
    } else {
      return B.get(A);
    }
  };
  var ht;
  var OP;
  var MV0;
  var OV0;
  Object.defineProperty(Vx, "__esModule", {
    value: true
  });
  Vx.LRUCache = undefined;
  Vx.snakeToCamel = Xn2;
  Vx.originalOrCamelOptions = JE6;
  function Xn2(A) {
    return A.replace(/([_][^_])/g, B => B.slice(1).toUpperCase());
  }
  function JE6(A) {
    function B(Q) {
      let G = A || {};
      return G[Q] ?? G[Xn2(Q)];
    }
    return {
      get: B
    };
  }
  class Fn2 {
    constructor(A) {
      ht.add(this);
      OP.set(this, new Map());
      this.capacity = A.capacity;
      this.maxAge = A.maxAge;
    }
    set(A, B) {
      Cw(this, ht, "m", MV0).call(this, A, B);
      Cw(this, ht, "m", OV0).call(this);
    }
    get(A) {
      let B = Cw(this, OP, "f").get(A);
      if (!B) {
        return;
      }
      Cw(this, ht, "m", MV0).call(this, A, B.value);
      Cw(this, ht, "m", OV0).call(this);
      return B.value;
    }
  }
  Vx.LRUCache = Fn2;
  OP = new WeakMap();
  ht = new WeakSet();
  MV0 = function A(B, Q) {
    Cw(this, OP, "f").delete(B);
    Cw(this, OP, "f").set(B, {
      value: Q,
      lastAccessed: Date.now()
    });
  };
  OV0 = function A() {
    let B = this.maxAge ? Date.now() - this.maxAge : 0;
    let Q = Cw(this, OP, "f").entries().next();
    while (!Q.done && (Cw(this, OP, "f").size > this.capacity || Q.value[1].lastAccessed < B)) {
      Cw(this, OP, "f").delete(Q.value[0]);
      Q = Cw(this, OP, "f").entries().next();
    }
  };
}
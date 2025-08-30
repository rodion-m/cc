(L_B, M_B) => {
  (function () {
    var A;
    var B;
    B = XD();
    M_B.exports = A = function () {
      class Q extends B {
        constructor(Z) {
          super(Z);
          this.value = "";
        }
        clone() {
          return Object.create(this);
        }
        substringData(Z, G) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        appendData(Z) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        insertData(Z, G) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        deleteData(Z, G) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        replaceData(Z, G, Y) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        isEqualNode(Z) {
          if (!super.isEqualNode(Z)) {
            return false;
          }
          if (Z.data !== this.data) {
            return false;
          }
          return true;
        }
      }
      Object.defineProperty(Q.prototype, "data", {
        get: function () {
          return this.value;
        },
        set: function (Z) {
          return this.value = Z || "";
        }
      });
      Object.defineProperty(Q.prototype, "length", {
        get: function () {
          return this.value.length;
        }
      });
      Object.defineProperty(Q.prototype, "textContent", {
        get: function () {
          return this.value;
        },
        set: function (Z) {
          return this.value = Z || "";
        }
      });
      return Q;
    }.call(this);
  }).call(L_B);
}
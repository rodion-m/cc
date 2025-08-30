(s_B, r_B) => {
  (function () {
    var A;
    r_B.exports = A = function () {
      class B {
        constructor(Q) {
          this.nodes = Q;
        }
        clone() {
          return this.nodes = null;
        }
        item(Q) {
          return this.nodes[Q] || null;
        }
      }
      Object.defineProperty(B.prototype, "length", {
        get: function () {
          return this.nodes.length || 0;
        }
      });
      return B;
    }.call(this);
  }).call(s_B);
}
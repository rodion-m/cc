(X_B, F_B) => {
  (function () {
    var A;
    F_B.exports = A = function () {
      class B {
        constructor(Q) {
          this.arr = Q || [];
        }
        item(Q) {
          return this.arr[Q] || null;
        }
        contains(Q) {
          return this.arr.indexOf(Q) !== -1;
        }
      }
      Object.defineProperty(B.prototype, "length", {
        get: function () {
          return this.arr.length;
        }
      });
      return B;
    }.call(this);
  }).call(X_B);
}
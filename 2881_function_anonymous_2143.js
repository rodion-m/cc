($_B, w_B) => {
  (function () {
    var A;
    w_B.exports = A = function () {
      class B {
        constructor(Q) {
          this.nodes = Q;
        }
        clone() {
          return this.nodes = null;
        }
        getNamedItem(Q) {
          return this.nodes[Q];
        }
        setNamedItem(Q) {
          var Z = this.nodes[Q.nodeName];
          this.nodes[Q.nodeName] = Q;
          return Z || null;
        }
        removeNamedItem(Q) {
          var Z = this.nodes[Q];
          delete this.nodes[Q];
          return Z || null;
        }
        item(Q) {
          return this.nodes[Object.keys(this.nodes)[Q]] || null;
        }
        getNamedItemNS(Q, Z) {
          throw new Error("This DOM method is not implemented.");
        }
        setNamedItemNS(Q) {
          throw new Error("This DOM method is not implemented.");
        }
        removeNamedItemNS(Q, Z) {
          throw new Error("This DOM method is not implemented.");
        }
      }
      Object.defineProperty(B.prototype, "length", {
        get: function () {
          return Object.keys(this.nodes).length || 0;
        }
      });
      return B;
    }.call(this);
  }).call($_B);
}
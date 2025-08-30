(XxB, FxB) => {
  (function () {
    var A;
    var B;
    B = aM0();
    FxB.exports = A = class Q extends B {
      constructor(Z) {
        super(Z);
      }
      document(Z, G) {
        var Y;
        var I;
        var W;
        var J;
        var X;
        G = this.filterOptions(G);
        J = "";
        X = Z.children;
        I = 0;
        W = X.length;
        for (; I < W; I++) {
          Y = X[I];
          J += this.writeChildNode(Y, G, 0);
        }
        if (G.pretty && J.slice(-G.newline.length) === G.newline) {
          J = J.slice(0, -G.newline.length);
        }
        return J;
      }
    };
  }).call(XxB);
}
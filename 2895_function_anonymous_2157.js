(n_B, a_B) => {
  (function () {
    var A;
    var B;
    var Q;
    Q = XD();
    A = wY();
    a_B.exports = B = class Z extends Q {
      constructor(G) {
        super(G);
        this.type = A.Dummy;
      }
      clone() {
        return Object.create(this);
      }
      toString(G) {
        return "";
      }
    };
  }).call(n_B);
}
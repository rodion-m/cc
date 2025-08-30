(m_B, d_B) => {
  (function () {
    var A;
    var B;
    var Q;
    A = wY();
    B = XD();
    d_B.exports = Q = class Z extends B {
      constructor(G, Y) {
        super(G);
        if (Y == null) {
          throw new Error("Missing raw text. " + this.debugInfo());
        }
        this.type = A.Raw;
        this.value = this.stringify.raw(Y);
      }
      clone() {
        return Object.create(this);
      }
      toString(G) {
        return this.options.writer.raw(this, this.options.writer.filterOptions(G));
      }
    };
  }).call(m_B);
}
(O_B, R_B) => {
  (function () {
    var A;
    var B;
    var Q;
    A = wY();
    Q = HI1();
    R_B.exports = B = class Z extends Q {
      constructor(G, Y) {
        super(G);
        if (Y == null) {
          throw new Error("Missing CDATA text. " + this.debugInfo());
        }
        this.name = "#cdata-section";
        this.type = A.CData;
        this.value = this.stringify.cdata(Y);
      }
      clone() {
        return Object.create(this);
      }
      toString(G) {
        return this.options.writer.cdata(this, this.options.writer.filterOptions(G));
      }
    };
  }).call(O_B);
}
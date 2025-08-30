(T_B, P_B) => {
  (function () {
    var A;
    var B;
    var Q;
    A = wY();
    B = HI1();
    P_B.exports = Q = class Z extends B {
      constructor(G, Y) {
        super(G);
        if (Y == null) {
          throw new Error("Missing comment text. " + this.debugInfo());
        }
        this.name = "#comment";
        this.type = A.Comment;
        this.value = this.stringify.comment(Y);
      }
      clone() {
        return Object.create(this);
      }
      toString(G) {
        return this.options.writer.comment(this, this.options.writer.filterOptions(G));
      }
    };
  }).call(T_B);
}
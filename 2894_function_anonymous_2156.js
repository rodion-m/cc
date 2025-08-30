(p_B, i_B) => {
  (function () {
    var A;
    var B;
    var Q;
    A = wY();
    B = HI1();
    i_B.exports = Q = class Z extends B {
      constructor(G, Y, I) {
        super(G);
        if (Y == null) {
          throw new Error("Missing instruction target. " + this.debugInfo());
        }
        this.type = A.ProcessingInstruction;
        this.target = this.stringify.insTarget(Y);
        this.name = this.target;
        if (I) {
          this.value = this.stringify.insValue(I);
        }
      }
      clone() {
        return Object.create(this);
      }
      toString(G) {
        return this.options.writer.processingInstruction(this, this.options.writer.filterOptions(G));
      }
      isEqualNode(G) {
        if (!super.isEqualNode(G)) {
          return false;
        }
        if (G.target !== this.target) {
          return false;
        }
        return true;
      }
    };
  }).call(p_B);
}
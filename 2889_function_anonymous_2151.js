(v_B, b_B) => {
  (function () {
    var A;
    var B;
    var Q;
    Q = XD();
    A = wY();
    b_B.exports = B = class Z extends Q {
      constructor(G, Y, I) {
        super(G);
        if (Y == null) {
          throw new Error("Missing DTD element name. " + this.debugInfo());
        }
        if (!I) {
          I = "(#PCDATA)";
        }
        if (Array.isArray(I)) {
          I = "(" + I.join(",") + ")";
        }
        this.name = this.stringify.name(Y);
        this.type = A.ElementDeclaration;
        this.value = this.stringify.dtdElementValue(I);
      }
      toString(G) {
        return this.options.writer.dtdElement(this, this.options.writer.filterOptions(G));
      }
    };
  }).call(v_B);
}
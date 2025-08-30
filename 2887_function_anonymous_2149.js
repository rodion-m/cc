(y_B, k_B) => {
  (function () {
    var A;
    var B;
    var Q;
    Q = XD();
    A = wY();
    k_B.exports = B = class Z extends Q {
      constructor(G, Y, I, W, J, X) {
        super(G);
        if (Y == null) {
          throw new Error("Missing DTD element name. " + this.debugInfo());
        }
        if (I == null) {
          throw new Error("Missing DTD attribute name. " + this.debugInfo(Y));
        }
        if (!W) {
          throw new Error("Missing DTD attribute type. " + this.debugInfo(Y));
        }
        if (!J) {
          throw new Error("Missing DTD attribute default. " + this.debugInfo(Y));
        }
        if (J.indexOf("#") !== 0) {
          J = "#" + J;
        }
        if (!J.match(/^(#REQUIRED|#IMPLIED|#FIXED|#DEFAULT)$/)) {
          throw new Error("Invalid default value type; expected: #REQUIRED, #IMPLIED, #FIXED or #DEFAULT. " + this.debugInfo(Y));
        }
        if (X && !J.match(/^(#FIXED|#DEFAULT)$/)) {
          throw new Error("Default value only applies to #FIXED or #DEFAULT. " + this.debugInfo(Y));
        }
        this.elementName = this.stringify.name(Y);
        this.type = A.AttributeDeclaration;
        this.attributeName = this.stringify.name(I);
        this.attributeType = this.stringify.dtdAttType(W);
        if (X) {
          this.defaultValue = this.stringify.dtdAttDefault(X);
        }
        this.defaultValueType = J;
      }
      toString(G) {
        return this.options.writer.dtdAttList(this, this.options.writer.filterOptions(G));
      }
    };
  }).call(y_B);
}
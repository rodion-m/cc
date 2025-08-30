(S_B, j_B) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    ({
      isObject: Z
    } = QO());
    Q = XD();
    A = wY();
    j_B.exports = B = class G extends Q {
      constructor(Y, I, W, J) {
        super(Y);
        if (Z(I)) {
          ({
            version: I,
            encoding: W,
            standalone: J
          } = I);
        }
        if (!I) {
          I = "1.0";
        }
        this.type = A.Declaration;
        this.version = this.stringify.xmlVersion(I);
        if (W != null) {
          this.encoding = this.stringify.xmlEncoding(W);
        }
        if (J != null) {
          this.standalone = this.stringify.xmlStandalone(J);
        }
      }
      toString(Y) {
        return this.options.writer.declaration(this, this.options.writer.filterOptions(Y));
      }
    };
  }).call(S_B);
}
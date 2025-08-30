(c_B, l_B) => {
  (function () {
    var A;
    var B;
    var Q;
    A = wY();
    B = HI1();
    l_B.exports = Q = function () {
      class Z extends B {
        constructor(G, Y) {
          super(G);
          if (Y == null) {
            throw new Error("Missing element text. " + this.debugInfo());
          }
          this.name = "#text";
          this.type = A.Text;
          this.value = this.stringify.text(Y);
        }
        clone() {
          return Object.create(this);
        }
        toString(G) {
          return this.options.writer.text(this, this.options.writer.filterOptions(G));
        }
        splitText(G) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        replaceWholeText(G) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      }
      Object.defineProperty(Z.prototype, "isElementContentWhitespace", {
        get: function () {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      });
      Object.defineProperty(Z.prototype, "wholeText", {
        get: function () {
          var G;
          var Y;
          var I;
          I = "";
          Y = this.previousSibling;
          while (Y) {
            I = Y.data + I;
            Y = Y.previousSibling;
          }
          I += this.data;
          G = this.nextSibling;
          while (G) {
            I = I + G.data;
            G = G.nextSibling;
          }
          return I;
        }
      });
      return Z;
    }.call(this);
  }).call(c_B);
}
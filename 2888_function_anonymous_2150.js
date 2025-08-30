(__B, x_B) => {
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
    x_B.exports = B = function () {
      class G extends Q {
        constructor(Y, I, W, J) {
          super(Y);
          if (W == null) {
            throw new Error("Missing DTD entity name. " + this.debugInfo(W));
          }
          if (J == null) {
            throw new Error("Missing DTD entity value. " + this.debugInfo(W));
          }
          this.pe = !!I;
          this.name = this.stringify.name(W);
          this.type = A.EntityDeclaration;
          if (!Z(J)) {
            this.value = this.stringify.dtdEntityValue(J);
            this.internal = true;
          } else {
            if (!J.pubID && !J.sysID) {
              throw new Error("Public and/or system identifiers are required for an external entity. " + this.debugInfo(W));
            }
            if (J.pubID && !J.sysID) {
              throw new Error("System identifier is required for a public external entity. " + this.debugInfo(W));
            }
            this.internal = false;
            if (J.pubID != null) {
              this.pubID = this.stringify.dtdPubID(J.pubID);
            }
            if (J.sysID != null) {
              this.sysID = this.stringify.dtdSysID(J.sysID);
            }
            if (J.nData != null) {
              this.nData = this.stringify.dtdNData(J.nData);
            }
            if (this.pe && this.nData) {
              throw new Error("Notation declaration is not allowed in a parameter entity. " + this.debugInfo(W));
            }
          }
        }
        toString(Y) {
          return this.options.writer.dtdEntity(this, this.options.writer.filterOptions(Y));
        }
      }
      Object.defineProperty(G.prototype, "publicId", {
        get: function () {
          return this.pubID;
        }
      });
      Object.defineProperty(G.prototype, "systemId", {
        get: function () {
          return this.sysID;
        }
      });
      Object.defineProperty(G.prototype, "notationName", {
        get: function () {
          return this.nData || null;
        }
      });
      Object.defineProperty(G.prototype, "inputEncoding", {
        get: function () {
          return null;
        }
      });
      Object.defineProperty(G.prototype, "xmlEncoding", {
        get: function () {
          return null;
        }
      });
      Object.defineProperty(G.prototype, "xmlVersion", {
        get: function () {
          return null;
        }
      });
      return G;
    }.call(this);
  }).call(__B);
}
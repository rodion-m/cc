(_b7, dbB) => {
  dbB.exports = Vh1;
  var mbB = oO0();
  var ubB = vG();
  var Gw5 = Jh1();
  var Yw5 = cO0();
  function Vh1() {
    mbB.call(this);
  }
  Vh1.prototype = Object.create(mbB.prototype, {
    substringData: {
      value: function A(B, Q) {
        if (arguments.length < 2) {
          throw new TypeError("Not enough arguments");
        }
        B = B >>> 0;
        Q = Q >>> 0;
        if (B > this.data.length || B < 0 || Q < 0) {
          ubB.IndexSizeError();
        }
        return this.data.substring(B, B + Q);
      }
    },
    appendData: {
      value: function A(B) {
        if (arguments.length < 1) {
          throw new TypeError("Not enough arguments");
        }
        this.data += String(B);
      }
    },
    insertData: {
      value: function A(B, Q) {
        return this.replaceData(B, 0, Q);
      }
    },
    deleteData: {
      value: function A(B, Q) {
        return this.replaceData(B, Q, "");
      }
    },
    replaceData: {
      value: function A(B, Q, Z) {
        var G = this.data;
        var Y = G.length;
        B = B >>> 0;
        Q = Q >>> 0;
        Z = String(Z);
        if (B > Y || B < 0) {
          ubB.IndexSizeError();
        }
        if (B + Q > Y) {
          Q = Y - B;
        }
        var I = G.substring(0, B);
        var W = G.substring(B + Q);
        this.data = I + Z + W;
      }
    },
    isEqual: {
      value: function A(B) {
        return this._data === B._data;
      }
    },
    length: {
      get: function () {
        return this.data.length;
      }
    }
  });
  Object.defineProperties(Vh1.prototype, Gw5);
  Object.defineProperties(Vh1.prototype, Yw5);
}
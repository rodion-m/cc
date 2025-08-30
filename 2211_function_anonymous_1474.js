_v2 => {
  Object.defineProperty(_v2, "__esModule", {
    value: true
  });
  _v2.AwsCrc32 = undefined;
  var yv2 = dJ0();
  var lJ0 = cJ0();
  var kv2 = KP1();
  var Q86 = function () {
    function A() {
      this.crc32 = new kv2.Crc32();
    }
    A.prototype.update = function (B) {
      if (lJ0.isEmptyData(B)) {
        return;
      }
      this.crc32.update(lJ0.convertToBuffer(B));
    };
    A.prototype.digest = function () {
      return yv2.__awaiter(this, undefined, undefined, function () {
        return yv2.__generator(this, function (B) {
          return [2, lJ0.numToUint8(this.crc32.digest())];
        });
      });
    };
    A.prototype.reset = function () {
      this.crc32 = new kv2.Crc32();
    };
    return A;
  }();
  _v2.AwsCrc32 = Q86;
}
Ku2 => {
  Object.defineProperty(Ku2, "__esModule", {
    value: true
  });
  Ku2.AwsCrc32 = undefined;
  var Fu2 = SX0();
  var _X0 = kX0();
  var Vu2 = rP1();
  var iY6 = function () {
    function A() {
      this.crc32 = new Vu2.Crc32();
    }
    A.prototype.update = function (B) {
      if (_X0.isEmptyData(B)) {
        return;
      }
      this.crc32.update(_X0.convertToBuffer(B));
    };
    A.prototype.digest = function () {
      return Fu2.__awaiter(this, undefined, undefined, function () {
        return Fu2.__generator(this, function (B) {
          return [2, _X0.numToUint8(this.crc32.digest())];
        });
      });
    };
    A.prototype.reset = function () {
      this.crc32 = new Vu2.Crc32();
    };
    return A;
  }();
  Ku2.AwsCrc32 = iY6;
}
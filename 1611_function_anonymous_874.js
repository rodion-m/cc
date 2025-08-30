SNA => {
  Object.defineProperty(SNA, "__esModule", {
    value: true
  });
  SNA.default = ZM9;
  var BM9 = QM9(X1("crypto"));
  function QM9(A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  }
  var BU1 = new Uint8Array(256);
  var AU1 = BU1.length;
  function ZM9() {
    if (AU1 > BU1.length - 16) {
      BM9.default.randomFillSync(BU1);
      AU1 = 0;
    }
    return BU1.slice(AU1, AU1 += 16);
  }
}
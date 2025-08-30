w8B => {
  Object.defineProperty(w8B, "__esModule", {
    value: true
  });
  w8B.getSignificand = w8B.getNormalBase2 = w8B.MIN_VALUE = w8B.MAX_NORMAL_EXPONENT = w8B.MIN_NORMAL_EXPONENT = w8B.SIGNIFICAND_WIDTH = undefined;
  w8B.SIGNIFICAND_WIDTH = 52;
  var ku6 = 2146435072;
  var _u6 = 1048575;
  var tU0 = 1023;
  w8B.MIN_NORMAL_EXPONENT = -tU0 + 1;
  w8B.MAX_NORMAL_EXPONENT = tU0;
  w8B.MIN_VALUE = Math.pow(2, -1022);
  function xu6(A) {
    let B = new DataView(new ArrayBuffer(8));
    B.setFloat64(0, A);
    return ((B.getUint32(0) & ku6) >> 20) - tU0;
  }
  w8B.getNormalBase2 = xu6;
  function vu6(A) {
    let B = new DataView(new ArrayBuffer(8));
    B.setFloat64(0, A);
    let Q = B.getUint32(0);
    let Z = B.getUint32(4);
    return (Q & _u6) * Math.pow(2, 32) + Z;
  }
  w8B.getSignificand = vu6;
}
(by8, JM2) => {
  var ss4 = wU();
  var rs4 = (A, B, Q) => {
    try {
      B = new ss4(B, Q);
    } catch (Z) {
      return false;
    }
    return B.test(A);
  };
  JM2.exports = rs4;
}
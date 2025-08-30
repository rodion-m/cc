(py8, SM2) => {
  var PM2 = wU();
  var wr4 = (A, B, Q) => {
    A = new PM2(A, Q);
    B = new PM2(B, Q);
    return A.intersects(B, Q);
  };
  SM2.exports = wr4;
}
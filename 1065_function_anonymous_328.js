(go5, ir0) => {
  var hp1 = X1("fs");
  var wvQ = pr0();
  function qvQ(A) {
    let Q = Buffer.alloc(150);
    let Z;
    try {
      Z = hp1.openSync(A, "r");
      hp1.readSync(Z, Q, 0, 150, 0);
      hp1.closeSync(Z);
    } catch (G) {}
    return wvQ(Q.toString());
  }
  ir0.exports = qvQ;
}
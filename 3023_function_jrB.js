function jrB(A, B) {
  var Q = j8(A);
  var Z = !Q && oO(A);
  var G = !Q && !Z && kq(A);
  var Y = !Q && !Z && !G && xc(A);
  var I = Q || Z || G || Y;
  var W = I ? NS0(A.length, String) : [];
  var J = W.length;
  for (var X in A) {
    if ((B || SrB.call(A, X)) && (!I || X != "length" && (!G || X != "offset" && X != "parent") && (!Y || X != "buffer" && X != "byteLength" && X != "byteOffset") && !wj(X, J))) {
      W.push(X);
    }
  }
  return W;
}
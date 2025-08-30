function zoB(A, B) {
  var Q = A.__data__;
  if (iS0(B)) {
    return Q[typeof B == "string" ? "string" : "hash"];
  } else {
    return Q.map;
  }
}
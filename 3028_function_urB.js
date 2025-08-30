function urB(A) {
  if (!t3(A)) {
    return _S0(A);
  }
  var B = kc(A);
  var Q = [];
  for (var Z in A) {
    if (Z != "constructor" || !B && !!grB.call(A, Z)) {
      Q.push(Z);
    }
  }
  return Q;
}
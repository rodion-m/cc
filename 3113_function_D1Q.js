function D1Q(A) {
  var B = -1;
  var Q = Array(A.size);
  A.forEach(function (Z) {
    Q[++B] = Z;
  });
  return Q;
}
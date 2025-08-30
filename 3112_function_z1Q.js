function z1Q(A) {
  var B = -1;
  var Q = Array(A.size);
  A.forEach(function (Z, G) {
    Q[++B] = [G, Z];
  });
  return Q;
}
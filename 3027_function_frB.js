function frB(A) {
  var B = [];
  if (A != null) {
    for (var Q in Object(A)) {
      B.push(Q);
    }
  }
  return B;
}
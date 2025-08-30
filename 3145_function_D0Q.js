function D0Q(A) {
  var B = A == null ? 0 : A.length;
  if (B) {
    return A[B - 1];
  } else {
    return undefined;
  }
}
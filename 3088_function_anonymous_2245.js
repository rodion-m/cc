function (A) {
  var B = [];
  while (A) {
    uc(B, cc(A));
    A = mc(A);
  }
  return B;
}
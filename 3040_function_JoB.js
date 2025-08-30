function JoB(A) {
  var B = this.__data__;
  var Q = Lj(B, A);
  if (Q < 0) {
    return undefined;
  } else {
    return B[Q][1];
  }
}
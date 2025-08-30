function WoB(A) {
  var B = this.__data__;
  var Q = Lj(B, A);
  if (Q < 0) {
    return false;
  }
  var Z = B.length - 1;
  if (Q == Z) {
    B.pop();
  } else {
    IoB.call(B, Q, 1);
  }
  --this.size;
  return true;
}
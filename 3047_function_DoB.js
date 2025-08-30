function DoB(A) {
  var B = Rj(this, A).delete(A);
  this.size -= B ? 1 : 0;
  return B;
}
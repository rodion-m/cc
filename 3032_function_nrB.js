function nrB(A) {
  var B = this.has(A) && delete this.__data__[A];
  this.size -= B ? 1 : 0;
  return B;
}
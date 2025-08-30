function EtB(A) {
  var B = this.__data__;
  var Q = B.delete(A);
  this.size = B.size;
  return Q;
}
function ttB(A) {
  var B = new A.constructor(A.byteLength);
  new lc(B).set(new lc(A));
  return B;
}
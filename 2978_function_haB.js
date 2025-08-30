function haB(A) {
  var B = typeof A;
  return A != null && (B == "object" || B == "function");
}
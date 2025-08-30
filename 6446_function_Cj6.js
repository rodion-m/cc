function Cj6(A) {
  var B = Dj6(A, "string");
  if (typeof B == "symbol") {
    return B;
  } else {
    return B + "";
  }
}
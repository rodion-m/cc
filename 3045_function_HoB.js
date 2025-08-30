function HoB(A) {
  var B = typeof A;
  if (B == "string" || B == "number" || B == "symbol" || B == "boolean") {
    return A !== "__proto__";
  } else {
    return A === null;
  }
}
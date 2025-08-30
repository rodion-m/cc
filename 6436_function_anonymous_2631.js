function (A) {
  var B = new RegExp(`(\\r?\\n)|[${My1}]+|[^\\S\\n\\r]+|[^${My1}]`, "ug");
  return A.match(B) || [];
}
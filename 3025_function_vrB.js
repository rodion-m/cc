function vrB(A) {
  if (!kc(A)) {
    return yS0(A);
  }
  var B = [];
  for (var Q in Object(A)) {
    if (xrB.call(A, Q) && Q != "constructor") {
      B.push(Q);
    }
  }
  return B;
}
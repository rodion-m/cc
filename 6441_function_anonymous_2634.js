function (A) {
  return A.split(/(\S.+?[.!?])(?=\s+|$)/);
}
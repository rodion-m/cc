function vS(A) {
  if (!Array.isArray) {
    return TdB(A) === "[object Array]";
  } else {
    return Array.isArray(A);
  }
}
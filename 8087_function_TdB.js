function TdB(A) {
  if (A == null) {
    if (A === undefined) {
      return "[object Undefined]";
    } else {
      return "[object Null]";
    }
  } else {
    return Object.prototype.toString.call(A);
  }
}
($v8, QP2) => {
  var d16 = /[|\\{}()[\]^$+*?.-]/g;
  QP2.exports = A => {
    if (typeof A !== "string") {
      throw new TypeError("Expected a string");
    }
    return A.replace(d16, "\\$&");
  };
}
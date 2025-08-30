(gn8, pn2) => {
  var aE6 = X1("buffer").Buffer;
  pn2.exports = function A(B) {
    if (typeof B === "string") {
      return B;
    }
    if (typeof B === "number" || aE6.isBuffer(B)) {
      return B.toString();
    }
    return JSON.stringify(B);
  };
}
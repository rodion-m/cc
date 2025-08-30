(Wy8, BL2) => {
  var ja4 = Object.freeze({
    loose: true
  });
  var ya4 = Object.freeze({});
  var ka4 = A => {
    if (!A) {
      return ya4;
    }
    if (typeof A !== "object") {
      return ja4;
    }
    return A;
  };
  BL2.exports = ka4;
}
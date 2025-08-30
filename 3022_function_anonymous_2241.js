function () {
  try {
    var A = nA1 && nA1.require && nA1.require("util").types;
    if (A) {
      return A;
    }
    return hu1 && hu1.binding && hu1.binding("util");
  } catch (B) {}
}
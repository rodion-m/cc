(ac5, xx0) => {
  var H21;
  xx0.exports = function () {
    if (!H21) {
      try {
        H21 = K21()("follow-redirects");
      } catch (A) {}
      if (typeof H21 !== "function") {
        H21 = function () {};
      }
    }
    H21.apply(null, arguments);
  };
}
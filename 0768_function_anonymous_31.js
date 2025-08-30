(Cd5, W_0) => {
  var C2Q = I_0();
  W_0.exports = function A(B) {
    if (C2Q(B) || B === 0) {
      return B;
    }
    if (B < 0) {
      return -1;
    } else {
      return 1;
    }
  };
}
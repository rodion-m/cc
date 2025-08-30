(Fy8, FL2) => {
  var XL2 = IF();
  var va4 = (A, B, Q = false) => {
    if (A instanceof XL2) {
      return A;
    }
    try {
      return new XL2(A, B);
    } catch (Z) {
      if (!Q) {
        return null;
      }
      throw Z;
    }
  };
  FL2.exports = va4;
}
(V$8, esA) => {
  var q84 = Fw1();
  function N84({
    maxRedirections: A
  }) {
    return B => {
      return function Q(Z, G) {
        let {
          maxRedirections: Y = A
        } = Z;
        if (!Y) {
          return B(Z, G);
        }
        let I = new q84(B, Y, Z, G);
        Z = {
          ...Z,
          maxRedirections: 0
        };
        return B(Z, I);
      };
    };
  }
  esA.exports = N84;
}
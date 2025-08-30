(m$8, atA) => {
  var eZ4 = Fw1();
  atA.exports = A => {
    let B = A?.maxRedirections;
    return Q => {
      return function Z(G, Y) {
        let {
          maxRedirections: I = B,
          ...W
        } = G;
        if (!I) {
          return Q(G, Y);
        }
        let J = new eZ4(Q, I, G, Y);
        return Q(W, J);
      };
    };
  };
}
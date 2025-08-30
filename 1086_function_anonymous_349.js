Oe0 => {
  Object.defineProperty(Oe0, "__esModule", {
    value: true
  });
  Oe0.operate = Oe0.hasLift = undefined;
  var bfQ = g8();
  function Me0(A) {
    return bfQ.isFunction(A?.lift);
  }
  Oe0.hasLift = Me0;
  function ffQ(A) {
    return function (B) {
      if (Me0(B)) {
        return B.lift(function (Q) {
          try {
            return A(Q, this);
          } catch (Z) {
            this.error(Z);
          }
        });
      }
      throw new TypeError("Unable to lift unknown Observable type");
    };
  }
  Oe0.operate = ffQ;
}
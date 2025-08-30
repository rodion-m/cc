zD6 => {
  var Ip2 = uS1();
  var aS1 = dS1();
  zD6.convert = (A, B, {
    context: Q = "The provided value"
  } = {}) => {
    if (typeof B !== "function") {
      throw new A.TypeError(Q + " is not a function");
    }
    function Z(...G) {
      let Y = aS1.tryWrapperForImpl(this);
      let I;
      for (let W = 0; W < G.length; W++) {
        G[W] = aS1.tryWrapperForImpl(G[W]);
      }
      I = Reflect.apply(B, Y, G);
      I = Ip2.any(I, {
        context: Q,
        globals: A
      });
      return I;
    }
    Z.construct = (...G) => {
      for (let I = 0; I < G.length; I++) {
        G[I] = aS1.tryWrapperForImpl(G[I]);
      }
      let Y = Reflect.construct(B, G);
      Y = Ip2.any(Y, {
        context: Q,
        globals: A
      });
      return Y;
    };
    Z[aS1.wrapperSymbol] = B;
    Z.objectReference = B;
    return Z;
  };
}
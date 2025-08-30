($xB, hv) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J;
    ({
      assign: W,
      isFunction: J
    } = QO());
    Q = lM0();
    Z = sM0();
    G = DxB();
    I = bf1();
    Y = ExB();
    A = wY();
    B = zI1();
    $xB.create = function (X, F, V, K) {
      var H;
      var z;
      if (X == null) {
        throw new Error("Root element needs a name.");
      }
      K = W({}, F, V, K);
      H = new Z(K);
      z = H.element(X);
      if (!K.headless) {
        H.declaration(K);
        if (K.pubID != null || K.sysID != null) {
          H.dtd(K);
        }
      }
      return z;
    };
    $xB.begin = function (X, F, V) {
      if (J(X)) {
        [F, V] = [X, F];
        X = {};
      }
      if (F) {
        return new G(X, F, V);
      } else {
        return new Z(X);
      }
    };
    $xB.stringWriter = function (X) {
      return new I(X);
    };
    $xB.streamWriter = function (X, F) {
      return new Y(X, F);
    };
    $xB.implementation = new Q();
    $xB.nodeType = A;
    $xB.writerState = B;
  }).call($xB);
}
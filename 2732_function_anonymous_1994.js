(SV7, qqB) => {
  var CY = qqB.exports = SM();
  var wqB = C$0();
  var gw0;
  var uw0;
  CY.codegen = gwB();
  CY.fetch = mwB();
  CY.path = lwB();
  CY.fs = CY.inquire("fs");
  CY.toArray = function A(B) {
    if (B) {
      var Q = Object.keys(B);
      var Z = new Array(Q.length);
      var G = 0;
      while (G < Q.length) {
        Z[G] = B[Q[G++]];
      }
      return Z;
    }
    return [];
  };
  CY.toObject = function A(B) {
    var Q = {};
    var Z = 0;
    while (Z < B.length) {
      var G = B[Z++];
      var Y = B[Z++];
      if (Y !== undefined) {
        Q[G] = Y;
      }
    }
    return Q;
  };
  var l85 = /\\/g;
  var p85 = /"/g;
  CY.isReserved = function A(B) {
    return /^(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$/.test(B);
  };
  CY.safeProp = function A(B) {
    if (!/^[$\w_]+$/.test(B) || CY.isReserved(B)) {
      return "[\"" + B.replace(l85, "\\\\").replace(p85, "\\\"") + "\"]";
    }
    return "." + B;
  };
  CY.ucFirst = function A(B) {
    return B.charAt(0).toUpperCase() + B.substring(1);
  };
  var i85 = /_([a-z])/g;
  CY.camelCase = function A(B) {
    return B.substring(0, 1) + B.substring(1).replace(i85, function (Q, Z) {
      return Z.toUpperCase();
    });
  };
  CY.compareFieldsById = function A(B, Q) {
    return B.id - Q.id;
  };
  CY.decorateType = function A(B, Q) {
    if (B.$type) {
      if (Q && B.$type.name !== Q) {
        CY.decorateRoot.remove(B.$type);
        B.$type.name = Q;
        CY.decorateRoot.add(B.$type);
      }
      return B.$type;
    }
    if (!gw0) {
      gw0 = Xv1();
    }
    var Z = new gw0(Q || B.name);
    CY.decorateRoot.add(Z);
    Z.ctor = B;
    Object.defineProperty(B, "$type", {
      value: Z,
      enumerable: false
    });
    Object.defineProperty(B.prototype, "$type", {
      value: Z,
      enumerable: false
    });
    return Z;
  };
  var n85 = 0;
  CY.decorateEnum = function A(B) {
    if (B.$type) {
      return B.$type;
    }
    if (!uw0) {
      uw0 = mw();
    }
    var Q = new uw0("Enum" + n85++, B);
    CY.decorateRoot.add(Q);
    Object.defineProperty(B, "$type", {
      value: Q,
      enumerable: false
    });
    return Q;
  };
  CY.setProperty = function A(B, Q, Z) {
    function G(Y, I, W) {
      var J = I.shift();
      if (J === "__proto__" || J === "prototype") {
        return Y;
      }
      if (I.length > 0) {
        Y[J] = G(Y[J] || {}, I, W);
      } else {
        var X = Y[J];
        if (X) {
          W = [].concat(X).concat(W);
        }
        Y[J] = W;
      }
      return Y;
    }
    if (typeof B !== "object") {
      throw TypeError("dst must be an object");
    }
    if (!Q) {
      throw TypeError("path must be specified");
    }
    Q = Q.split(".");
    return G(B, Q, Z);
  };
  Object.defineProperty(CY, "decorateRoot", {
    get: function () {
      return wqB.decorated ||= new (Kv1())();
    }
  });
}
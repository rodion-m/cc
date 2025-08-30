(hn8, ln2) => {
  var bE6 = vn2();
  var ut = ft().Buffer;
  var WM = X1("crypto");
  var fn2 = LV0();
  var bn2 = X1("util");
  var fE6 = `"%s" is not a valid algorithm.
  Supported algorithms are:
  "HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512" and "none".`;
  var k31 = "secret must be a string or buffer";
  var gt = "key must be a string or a buffer";
  var hE6 = "key must be a string, a buffer or an object";
  var vV0 = typeof WM.createPublicKey === "function";
  if (vV0) {
    gt += " or a KeyObject";
    k31 += "or a KeyObject";
  }
  function hn2(A) {
    if (ut.isBuffer(A)) {
      return;
    }
    if (typeof A === "string") {
      return;
    }
    if (!vV0) {
      throw Uw(gt);
    }
    if (typeof A !== "object") {
      throw Uw(gt);
    }
    if (typeof A.type !== "string") {
      throw Uw(gt);
    }
    if (typeof A.asymmetricKeyType !== "string") {
      throw Uw(gt);
    }
    if (typeof A.export !== "function") {
      throw Uw(gt);
    }
  }
  function gn2(A) {
    if (ut.isBuffer(A)) {
      return;
    }
    if (typeof A === "string") {
      return;
    }
    if (typeof A === "object") {
      return;
    }
    throw Uw(hE6);
  }
  function gE6(A) {
    if (ut.isBuffer(A)) {
      return;
    }
    if (typeof A === "string") {
      return A;
    }
    if (!vV0) {
      throw Uw(k31);
    }
    if (typeof A !== "object") {
      throw Uw(k31);
    }
    if (A.type !== "secret") {
      throw Uw(k31);
    }
    if (typeof A.export !== "function") {
      throw Uw(k31);
    }
  }
  function bV0(A) {
    return A.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function un2(A) {
    A = A.toString();
    var B = 4 - A.length % 4;
    if (B !== 4) {
      for (var Q = 0; Q < B; ++Q) {
        A += "=";
      }
    }
    return A.replace(/\-/g, "+").replace(/_/g, "/");
  }
  function Uw(A) {
    var B = [].slice.call(arguments, 1);
    var Q = bn2.format.bind(bn2, A).apply(null, B);
    return new TypeError(Q);
  }
  function uE6(A) {
    return ut.isBuffer(A) || typeof A === "string";
  }
  function _31(A) {
    if (!uE6(A)) {
      A = JSON.stringify(A);
    }
    return A;
  }
  function mn2(A) {
    return function B(Q, Z) {
      gE6(Z);
      Q = _31(Q);
      var G = WM.createHmac("sha" + A, Z);
      G.update(Q);
      var Y = G.digest("base64");
      return bV0(Y);
    };
  }
  function mE6(A) {
    return function B(Q, Z, G) {
      var Y = mn2(A)(Q, G);
      return bE6(ut.from(Z), ut.from(Y));
    };
  }
  function dn2(A) {
    return function B(Q, Z) {
      gn2(Z);
      Q = _31(Q);
      var G = WM.createSign("RSA-SHA" + A);
      G.update(Q);
      var Y = G.sign(Z, "base64");
      return bV0(Y);
    };
  }
  function cn2(A) {
    return function B(Q, Z, G) {
      hn2(G);
      Q = _31(Q);
      Z = un2(Z);
      var Y = WM.createVerify("RSA-SHA" + A);
      Y.update(Q);
      return Y.verify(G, Z, "base64");
    };
  }
  function dE6(A) {
    return function B(Q, Z) {
      gn2(Z);
      Q = _31(Q);
      var G = WM.createSign("RSA-SHA" + A);
      G.update(Q);
      var Y = G.sign({
        key: Z,
        padding: WM.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: WM.constants.RSA_PSS_SALTLEN_DIGEST
      }, "base64");
      return bV0(Y);
    };
  }
  function cE6(A) {
    return function B(Q, Z, G) {
      hn2(G);
      Q = _31(Q);
      Z = un2(Z);
      var Y = WM.createVerify("RSA-SHA" + A);
      Y.update(Q);
      return Y.verify({
        key: G,
        padding: WM.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: WM.constants.RSA_PSS_SALTLEN_DIGEST
      }, Z, "base64");
    };
  }
  function lE6(A) {
    var B = dn2(A);
    return function Q() {
      var Z = B.apply(null, arguments);
      Z = fn2.derToJose(Z, "ES" + A);
      return Z;
    };
  }
  function pE6(A) {
    var B = cn2(A);
    return function Q(Z, G, Y) {
      G = fn2.joseToDer(G, "ES" + A).toString("base64");
      var I = B(Z, G, Y);
      return I;
    };
  }
  function iE6() {
    return function A() {
      return "";
    };
  }
  function nE6() {
    return function A(B, Q) {
      return Q === "";
    };
  }
  ln2.exports = function A(B) {
    var Q = {
      hs: mn2,
      rs: dn2,
      ps: dE6,
      es: lE6,
      none: iE6
    };
    var Z = {
      hs: mE6,
      rs: cn2,
      ps: cE6,
      es: pE6,
      none: nE6
    };
    var G = B.match(/^(RS|PS|ES|HS)(256|384|512)$|^(none)$/);
    if (!G) {
      throw Uw(fE6, B);
    }
    var Y = (G[1] || G[3]).toLowerCase();
    var I = G[2];
    return {
      sign: Q[Y](I),
      verify: Z[Y](I)
    };
  };
}
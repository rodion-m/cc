(wM7, ljB) => {
  var jv = _4();
  aw();
  Rv();
  gL0();
  Vd();
  mb1();
  lL0();
  ab1();
  nY1();
  b5();
  ob1();
  var pL0 = jv.asn1;
  var I01 = ljB.exports = jv.pki = jv.pki || {};
  I01.pemToDer = function (A) {
    var B = jv.pem.decode(A)[0];
    if (B.procType && B.procType.type === "ENCRYPTED") {
      throw new Error("Could not convert PEM to DER; PEM is encrypted.");
    }
    return jv.util.createBuffer(B.body);
  };
  I01.privateKeyFromPem = function (A) {
    var B = jv.pem.decode(A)[0];
    if (B.type !== "PRIVATE KEY" && B.type !== "RSA PRIVATE KEY") {
      var Q = new Error("Could not convert private key from PEM; PEM header type is not \"PRIVATE KEY\" or \"RSA PRIVATE KEY\".");
      Q.headerType = B.type;
      throw Q;
    }
    if (B.procType && B.procType.type === "ENCRYPTED") {
      throw new Error("Could not convert private key from PEM; PEM is encrypted.");
    }
    var Z = pL0.fromDer(B.body);
    return I01.privateKeyFromAsn1(Z);
  };
  I01.privateKeyToPem = function (A, B) {
    var Q = {
      type: "RSA PRIVATE KEY",
      body: pL0.toDer(I01.privateKeyToAsn1(A)).getBytes()
    };
    return jv.pem.encode(Q, {
      maxline: B
    });
  };
  I01.privateKeyInfoToPem = function (A, B) {
    var Q = {
      type: "PRIVATE KEY",
      body: pL0.toDer(A).getBytes()
    };
    return jv.pem.encode(Q, {
      maxline: B
    });
  };
}
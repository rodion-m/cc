(HM7, SjB) => {
  var XB = _4();
  Ov();
  aw();
  lY1();
  pM();
  Rv();
  mb1();
  Vd();
  HE();
  SL0();
  nY1();
  b5();
  if (typeof hL0 === "undefined") {
    hL0 = XB.jsbn.BigInteger;
  }
  var hL0;
  var XA = XB.asn1;
  var P4 = XB.pki = XB.pki || {};
  SjB.exports = P4.pbe = XB.pbe = XB.pbe || {};
  var zd = P4.oids;
  var Zz5 = {
    name: "EncryptedPrivateKeyInfo",
    tagClass: XA.Class.UNIVERSAL,
    type: XA.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "EncryptedPrivateKeyInfo.encryptionAlgorithm",
      tagClass: XA.Class.UNIVERSAL,
      type: XA.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "AlgorithmIdentifier.algorithm",
        tagClass: XA.Class.UNIVERSAL,
        type: XA.Type.OID,
        constructed: false,
        capture: "encryptionOid"
      }, {
        name: "AlgorithmIdentifier.parameters",
        tagClass: XA.Class.UNIVERSAL,
        type: XA.Type.SEQUENCE,
        constructed: true,
        captureAsn1: "encryptionParams"
      }]
    }, {
      name: "EncryptedPrivateKeyInfo.encryptedData",
      tagClass: XA.Class.UNIVERSAL,
      type: XA.Type.OCTETSTRING,
      constructed: false,
      capture: "encryptedData"
    }]
  };
  var Gz5 = {
    name: "PBES2Algorithms",
    tagClass: XA.Class.UNIVERSAL,
    type: XA.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "PBES2Algorithms.keyDerivationFunc",
      tagClass: XA.Class.UNIVERSAL,
      type: XA.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "PBES2Algorithms.keyDerivationFunc.oid",
        tagClass: XA.Class.UNIVERSAL,
        type: XA.Type.OID,
        constructed: false,
        capture: "kdfOid"
      }, {
        name: "PBES2Algorithms.params",
        tagClass: XA.Class.UNIVERSAL,
        type: XA.Type.SEQUENCE,
        constructed: true,
        value: [{
          name: "PBES2Algorithms.params.salt",
          tagClass: XA.Class.UNIVERSAL,
          type: XA.Type.OCTETSTRING,
          constructed: false,
          capture: "kdfSalt"
        }, {
          name: "PBES2Algorithms.params.iterationCount",
          tagClass: XA.Class.UNIVERSAL,
          type: XA.Type.INTEGER,
          constructed: false,
          capture: "kdfIterationCount"
        }, {
          name: "PBES2Algorithms.params.keyLength",
          tagClass: XA.Class.UNIVERSAL,
          type: XA.Type.INTEGER,
          constructed: false,
          optional: true,
          capture: "keyLength"
        }, {
          name: "PBES2Algorithms.params.prf",
          tagClass: XA.Class.UNIVERSAL,
          type: XA.Type.SEQUENCE,
          constructed: true,
          optional: true,
          value: [{
            name: "PBES2Algorithms.params.prf.algorithm",
            tagClass: XA.Class.UNIVERSAL,
            type: XA.Type.OID,
            constructed: false,
            capture: "prfOid"
          }]
        }]
      }]
    }, {
      name: "PBES2Algorithms.encryptionScheme",
      tagClass: XA.Class.UNIVERSAL,
      type: XA.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "PBES2Algorithms.encryptionScheme.oid",
        tagClass: XA.Class.UNIVERSAL,
        type: XA.Type.OID,
        constructed: false,
        capture: "encOid"
      }, {
        name: "PBES2Algorithms.encryptionScheme.iv",
        tagClass: XA.Class.UNIVERSAL,
        type: XA.Type.OCTETSTRING,
        constructed: false,
        capture: "encIv"
      }]
    }]
  };
  var Yz5 = {
    name: "pkcs-12PbeParams",
    tagClass: XA.Class.UNIVERSAL,
    type: XA.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "pkcs-12PbeParams.salt",
      tagClass: XA.Class.UNIVERSAL,
      type: XA.Type.OCTETSTRING,
      constructed: false,
      capture: "salt"
    }, {
      name: "pkcs-12PbeParams.iterations",
      tagClass: XA.Class.UNIVERSAL,
      type: XA.Type.INTEGER,
      constructed: false,
      capture: "iterations"
    }]
  };
  P4.encryptPrivateKeyInfo = function (A, B, Q) {
    Q = Q || {};
    Q.saltSize = Q.saltSize || 8;
    Q.count = Q.count || 2048;
    Q.algorithm = Q.algorithm || "aes128";
    Q.prfAlgorithm = Q.prfAlgorithm || "sha1";
    var Z = XB.random.getBytesSync(Q.saltSize);
    var G = Q.count;
    var Y = XA.integerToDer(G);
    var I;
    var W;
    var J;
    if (Q.algorithm.indexOf("aes") === 0 || Q.algorithm === "des") {
      var X;
      var F;
      var V;
      switch (Q.algorithm) {
        case "aes128":
          I = 16;
          X = 16;
          F = zd["aes128-CBC"];
          V = XB.aes.createEncryptionCipher;
          break;
        case "aes192":
          I = 24;
          X = 16;
          F = zd["aes192-CBC"];
          V = XB.aes.createEncryptionCipher;
          break;
        case "aes256":
          I = 32;
          X = 16;
          F = zd["aes256-CBC"];
          V = XB.aes.createEncryptionCipher;
          break;
        case "des":
          I = 8;
          X = 8;
          F = zd.desCBC;
          V = XB.des.createEncryptionCipher;
          break;
        default:
          var K = new Error("Cannot encrypt private key. Unknown encryption algorithm.");
          K.algorithm = Q.algorithm;
          throw K;
      }
      var H = "hmacWith" + Q.prfAlgorithm.toUpperCase();
      var z = PjB(H);
      var D = XB.pkcs5.pbkdf2(B, Z, G, I, z);
      var C = XB.random.getBytesSync(X);
      var w = V(D);
      w.start(C);
      w.update(XA.toDer(A));
      w.finish();
      J = w.output.getBytes();
      var L = Iz5(Z, Y, I, H);
      W = XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [XA.create(XA.Class.UNIVERSAL, XA.Type.OID, false, XA.oidToDer(zd.pkcs5PBES2).getBytes()), XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [XA.create(XA.Class.UNIVERSAL, XA.Type.OID, false, XA.oidToDer(zd.pkcs5PBKDF2).getBytes()), L]), XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [XA.create(XA.Class.UNIVERSAL, XA.Type.OID, false, XA.oidToDer(F).getBytes()), XA.create(XA.Class.UNIVERSAL, XA.Type.OCTETSTRING, false, C)])])]);
    } else if (Q.algorithm === "3des") {
      I = 24;
      var N = new XB.util.ByteBuffer(Z);
      var D = P4.pbe.generatePkcs12Key(B, N, 1, G, I);
      var C = P4.pbe.generatePkcs12Key(B, N, 2, G, I);
      var w = XB.des.createEncryptionCipher(D);
      w.start(C);
      w.update(XA.toDer(A));
      w.finish();
      J = w.output.getBytes();
      W = XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [XA.create(XA.Class.UNIVERSAL, XA.Type.OID, false, XA.oidToDer(zd["pbeWithSHAAnd3-KeyTripleDES-CBC"]).getBytes()), XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [XA.create(XA.Class.UNIVERSAL, XA.Type.OCTETSTRING, false, Z), XA.create(XA.Class.UNIVERSAL, XA.Type.INTEGER, false, Y.getBytes())])]);
    } else {
      var K = new Error("Cannot encrypt private key. Unknown encryption algorithm.");
      K.algorithm = Q.algorithm;
      throw K;
    }
    var T = XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [W, XA.create(XA.Class.UNIVERSAL, XA.Type.OCTETSTRING, false, J)]);
    return T;
  };
  P4.decryptPrivateKeyInfo = function (A, B) {
    var Q = null;
    var Z = {};
    var G = [];
    if (!XA.validate(A, Zz5, Z, G)) {
      var Y = new Error("Cannot read encrypted private key. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
      Y.errors = G;
      throw Y;
    }
    var I = XA.derToOid(Z.encryptionOid);
    var W = P4.pbe.getCipher(I, Z.encryptionParams, B);
    var J = XB.util.createBuffer(Z.encryptedData);
    W.update(J);
    if (W.finish()) {
      Q = XA.fromDer(W.output);
    }
    return Q;
  };
  P4.encryptedPrivateKeyToPem = function (A, B) {
    var Q = {
      type: "ENCRYPTED PRIVATE KEY",
      body: XA.toDer(A).getBytes()
    };
    return XB.pem.encode(Q, {
      maxline: B
    });
  };
  P4.encryptedPrivateKeyFromPem = function (A) {
    var B = XB.pem.decode(A)[0];
    if (B.type !== "ENCRYPTED PRIVATE KEY") {
      var Q = new Error("Could not convert encrypted private key from PEM; PEM header type is \"ENCRYPTED PRIVATE KEY\".");
      Q.headerType = B.type;
      throw Q;
    }
    if (B.procType && B.procType.type === "ENCRYPTED") {
      throw new Error("Could not convert encrypted private key from PEM; PEM is encrypted.");
    }
    return XA.fromDer(B.body);
  };
  P4.encryptRsaPrivateKey = function (A, B, Q) {
    Q = Q || {};
    if (!Q.legacy) {
      var Z = P4.wrapRsaPrivateKey(P4.privateKeyToAsn1(A));
      Z = P4.encryptPrivateKeyInfo(Z, B, Q);
      return P4.encryptedPrivateKeyToPem(Z);
    }
    var G;
    var Y;
    var I;
    var W;
    switch (Q.algorithm) {
      case "aes128":
        G = "AES-128-CBC";
        I = 16;
        Y = XB.random.getBytesSync(16);
        W = XB.aes.createEncryptionCipher;
        break;
      case "aes192":
        G = "AES-192-CBC";
        I = 24;
        Y = XB.random.getBytesSync(16);
        W = XB.aes.createEncryptionCipher;
        break;
      case "aes256":
        G = "AES-256-CBC";
        I = 32;
        Y = XB.random.getBytesSync(16);
        W = XB.aes.createEncryptionCipher;
        break;
      case "3des":
        G = "DES-EDE3-CBC";
        I = 24;
        Y = XB.random.getBytesSync(8);
        W = XB.des.createEncryptionCipher;
        break;
      case "des":
        G = "DES-CBC";
        I = 8;
        Y = XB.random.getBytesSync(8);
        W = XB.des.createEncryptionCipher;
        break;
      default:
        var J = new Error("Could not encrypt RSA private key; unsupported encryption algorithm \"" + Q.algorithm + "\".");
        J.algorithm = Q.algorithm;
        throw J;
    }
    var X = XB.pbe.opensslDeriveBytes(B, Y.substr(0, 8), I);
    var F = W(X);
    F.start(Y);
    F.update(XA.toDer(P4.privateKeyToAsn1(A)));
    F.finish();
    var V = {
      type: "RSA PRIVATE KEY",
      procType: {
        version: "4",
        type: "ENCRYPTED"
      },
      dekInfo: {
        algorithm: G,
        parameters: XB.util.bytesToHex(Y).toUpperCase()
      },
      body: F.output.getBytes()
    };
    return XB.pem.encode(V);
  };
  P4.decryptRsaPrivateKey = function (A, B) {
    var Q = null;
    var Z = XB.pem.decode(A)[0];
    if (Z.type !== "ENCRYPTED PRIVATE KEY" && Z.type !== "PRIVATE KEY" && Z.type !== "RSA PRIVATE KEY") {
      var G = new Error("Could not convert private key from PEM; PEM header type is not \"ENCRYPTED PRIVATE KEY\", \"PRIVATE KEY\", or \"RSA PRIVATE KEY\".");
      G.headerType = G;
      throw G;
    }
    if (Z.procType && Z.procType.type === "ENCRYPTED") {
      var Y;
      var I;
      switch (Z.dekInfo.algorithm) {
        case "DES-CBC":
          Y = 8;
          I = XB.des.createDecryptionCipher;
          break;
        case "DES-EDE3-CBC":
          Y = 24;
          I = XB.des.createDecryptionCipher;
          break;
        case "AES-128-CBC":
          Y = 16;
          I = XB.aes.createDecryptionCipher;
          break;
        case "AES-192-CBC":
          Y = 24;
          I = XB.aes.createDecryptionCipher;
          break;
        case "AES-256-CBC":
          Y = 32;
          I = XB.aes.createDecryptionCipher;
          break;
        case "RC2-40-CBC":
          Y = 5;
          I = function (V) {
            return XB.rc2.createDecryptionCipher(V, 40);
          };
          break;
        case "RC2-64-CBC":
          Y = 8;
          I = function (V) {
            return XB.rc2.createDecryptionCipher(V, 64);
          };
          break;
        case "RC2-128-CBC":
          Y = 16;
          I = function (V) {
            return XB.rc2.createDecryptionCipher(V, 128);
          };
          break;
        default:
          var G = new Error("Could not decrypt private key; unsupported encryption algorithm \"" + Z.dekInfo.algorithm + "\".");
          G.algorithm = Z.dekInfo.algorithm;
          throw G;
      }
      var W = XB.util.hexToBytes(Z.dekInfo.parameters);
      var J = XB.pbe.opensslDeriveBytes(B, W.substr(0, 8), Y);
      var X = I(J);
      X.start(W);
      X.update(XB.util.createBuffer(Z.body));
      if (X.finish()) {
        Q = X.output.getBytes();
      } else {
        return Q;
      }
    } else {
      Q = Z.body;
    }
    if (Z.type === "ENCRYPTED PRIVATE KEY") {
      Q = P4.decryptPrivateKeyInfo(XA.fromDer(Q), B);
    } else {
      Q = XA.fromDer(Q);
    }
    if (Q !== null) {
      Q = P4.privateKeyFromAsn1(Q);
    }
    return Q;
  };
  P4.pbe.generatePkcs12Key = function (A, B, Q, Z, G, Y) {
    var I;
    var W;
    if (typeof Y === "undefined" || Y === null) {
      if (!("sha1" in XB.md)) {
        throw new Error("\"sha1\" hash algorithm unavailable.");
      }
      Y = XB.md.sha1.create();
    }
    var {
      digestLength: J,
      blockLength: X
    } = Y;
    var F = new XB.util.ByteBuffer();
    var V = new XB.util.ByteBuffer();
    if (A !== null && A !== undefined) {
      for (W = 0; W < A.length; W++) {
        V.putInt16(A.charCodeAt(W));
      }
      V.putInt16(0);
    }
    var K = V.length();
    var H = B.length();
    var z = new XB.util.ByteBuffer();
    z.fillWithByte(Q, X);
    var D = X * Math.ceil(H / X);
    var C = new XB.util.ByteBuffer();
    for (W = 0; W < D; W++) {
      C.putByte(B.at(W % H));
    }
    var w = X * Math.ceil(K / X);
    var L = new XB.util.ByteBuffer();
    for (W = 0; W < w; W++) {
      L.putByte(V.at(W % K));
    }
    var N = C;
    N.putBuffer(L);
    var T = Math.ceil(G / J);
    for (var M = 1; M <= T; M++) {
      var P = new XB.util.ByteBuffer();
      P.putBytes(z.bytes());
      P.putBytes(N.bytes());
      for (var _ = 0; _ < Z; _++) {
        Y.start();
        Y.update(P.getBytes());
        P = Y.digest();
      }
      var b = new XB.util.ByteBuffer();
      for (W = 0; W < X; W++) {
        b.putByte(P.at(W % J));
      }
      var j = Math.ceil(H / X) + Math.ceil(K / X);
      var l = new XB.util.ByteBuffer();
      for (I = 0; I < j; I++) {
        var u = new XB.util.ByteBuffer(N.getBytes(X));
        var o = 511;
        for (W = b.length() - 1; W >= 0; W--) {
          o = o >> 8;
          o += b.at(W) + u.at(W);
          u.setAt(W, o & 255);
        }
        l.putBuffer(u);
      }
      N = l;
      F.putBuffer(P);
    }
    F.truncate(F.length() - G);
    return F;
  };
  P4.pbe.getCipher = function (A, B, Q) {
    switch (A) {
      case P4.oids.pkcs5PBES2:
        return P4.pbe.getCipherForPBES2(A, B, Q);
      case P4.oids["pbeWithSHAAnd3-KeyTripleDES-CBC"]:
      case P4.oids["pbewithSHAAnd40BitRC2-CBC"]:
        return P4.pbe.getCipherForPKCS12PBE(A, B, Q);
      default:
        var Z = new Error("Cannot read encrypted PBE data block. Unsupported OID.");
        Z.oid = A;
        Z.supportedOids = ["pkcs5PBES2", "pbeWithSHAAnd3-KeyTripleDES-CBC", "pbewithSHAAnd40BitRC2-CBC"];
        throw Z;
    }
  };
  P4.pbe.getCipherForPBES2 = function (A, B, Q) {
    var Z = {};
    var G = [];
    if (!XA.validate(B, Gz5, Z, G)) {
      var Y = new Error("Cannot read password-based-encryption algorithm parameters. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
      Y.errors = G;
      throw Y;
    }
    A = XA.derToOid(Z.kdfOid);
    if (A !== P4.oids.pkcs5PBKDF2) {
      var Y = new Error("Cannot read encrypted private key. Unsupported key derivation function OID.");
      Y.oid = A;
      Y.supportedOids = ["pkcs5PBKDF2"];
      throw Y;
    }
    A = XA.derToOid(Z.encOid);
    if (A !== P4.oids["aes128-CBC"] && A !== P4.oids["aes192-CBC"] && A !== P4.oids["aes256-CBC"] && A !== P4.oids["des-EDE3-CBC"] && A !== P4.oids.desCBC) {
      var Y = new Error("Cannot read encrypted private key. Unsupported encryption scheme OID.");
      Y.oid = A;
      Y.supportedOids = ["aes128-CBC", "aes192-CBC", "aes256-CBC", "des-EDE3-CBC", "desCBC"];
      throw Y;
    }
    var I = Z.kdfSalt;
    var W = XB.util.createBuffer(Z.kdfIterationCount);
    W = W.getInt(W.length() << 3);
    var J;
    var X;
    switch (P4.oids[A]) {
      case "aes128-CBC":
        J = 16;
        X = XB.aes.createDecryptionCipher;
        break;
      case "aes192-CBC":
        J = 24;
        X = XB.aes.createDecryptionCipher;
        break;
      case "aes256-CBC":
        J = 32;
        X = XB.aes.createDecryptionCipher;
        break;
      case "des-EDE3-CBC":
        J = 24;
        X = XB.des.createDecryptionCipher;
        break;
      case "desCBC":
        J = 8;
        X = XB.des.createDecryptionCipher;
        break;
    }
    var F = TjB(Z.prfOid);
    var V = XB.pkcs5.pbkdf2(Q, I, W, J, F);
    var K = Z.encIv;
    var H = X(V);
    H.start(K);
    return H;
  };
  P4.pbe.getCipherForPKCS12PBE = function (A, B, Q) {
    var Z = {};
    var G = [];
    if (!XA.validate(B, Yz5, Z, G)) {
      var Y = new Error("Cannot read password-based-encryption algorithm parameters. ASN.1 object is not a supported EncryptedPrivateKeyInfo.");
      Y.errors = G;
      throw Y;
    }
    var I = XB.util.createBuffer(Z.salt);
    var W = XB.util.createBuffer(Z.iterations);
    W = W.getInt(W.length() << 3);
    var J;
    var X;
    var F;
    switch (A) {
      case P4.oids["pbeWithSHAAnd3-KeyTripleDES-CBC"]:
        J = 24;
        X = 8;
        F = XB.des.startDecrypting;
        break;
      case P4.oids["pbewithSHAAnd40BitRC2-CBC"]:
        J = 5;
        X = 8;
        F = function (D, C) {
          var w = XB.rc2.createDecryptionCipher(D, 40);
          w.start(C, null);
          return w;
        };
        break;
      default:
        var Y = new Error("Cannot read PKCS #12 PBE data block. Unsupported OID.");
        Y.oid = A;
        throw Y;
    }
    var V = TjB(Z.prfOid);
    var K = P4.pbe.generatePkcs12Key(Q, I, 1, W, J, V);
    V.start();
    var H = P4.pbe.generatePkcs12Key(Q, I, 2, W, X, V);
    return F(K, H);
  };
  P4.pbe.opensslDeriveBytes = function (A, B, Q, Z) {
    if (typeof Z === "undefined" || Z === null) {
      if (!("md5" in XB.md)) {
        throw new Error("\"md5\" hash algorithm unavailable.");
      }
      Z = XB.md.md5.create();
    }
    if (B === null) {
      B = "";
    }
    var G = [RjB(Z, A + B)];
    for (var Y = 16, I = 1; Y < Q; ++I, Y += 16) {
      G.push(RjB(Z, G[I - 1] + A + B));
    }
    return G.join("").substr(0, Q);
  };
  function RjB(A, B) {
    return A.start().update(B).digest().getBytes();
  }
  function TjB(A) {
    var B;
    if (!A) {
      B = "hmacWithSHA1";
    } else {
      B = P4.oids[XA.derToOid(A)];
      if (!B) {
        var Q = new Error("Unsupported PRF OID.");
        Q.oid = A;
        Q.supported = ["hmacWithSHA1", "hmacWithSHA224", "hmacWithSHA256", "hmacWithSHA384", "hmacWithSHA512"];
        throw Q;
      }
    }
    return PjB(B);
  }
  function PjB(A) {
    var B = XB.md;
    switch (A) {
      case "hmacWithSHA224":
        B = XB.md.sha512;
      case "hmacWithSHA1":
      case "hmacWithSHA256":
      case "hmacWithSHA384":
      case "hmacWithSHA512":
        A = A.substr(8).toLowerCase();
        break;
      default:
        var Q = new Error("Unsupported PRF algorithm.");
        Q.algorithm = A;
        Q.supported = ["hmacWithSHA1", "hmacWithSHA224", "hmacWithSHA256", "hmacWithSHA384", "hmacWithSHA512"];
        throw Q;
    }
    if (!B || !(A in B)) {
      throw new Error("Unknown hash algorithm: " + A);
    }
    return B[A].create();
  }
  function Iz5(A, B, Q, Z) {
    var G = XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [XA.create(XA.Class.UNIVERSAL, XA.Type.OCTETSTRING, false, A), XA.create(XA.Class.UNIVERSAL, XA.Type.INTEGER, false, B.getBytes())]);
    if (Z !== "hmacWithSHA1") {
      G.value.push(XA.create(XA.Class.UNIVERSAL, XA.Type.INTEGER, false, XB.util.hexToBytes(Q.toString(16))), XA.create(XA.Class.UNIVERSAL, XA.Type.SEQUENCE, true, [XA.create(XA.Class.UNIVERSAL, XA.Type.OID, false, XA.oidToDer(P4.oids[Z]).getBytes()), XA.create(XA.Class.UNIVERSAL, XA.Type.NULL, false, "")]));
    }
    return G;
  }
}
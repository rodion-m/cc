($M7, cjB) => {
  var X3 = _4();
  aw();
  t11();
  Rv();
  uL0();
  gL0();
  HE();
  nY1();
  Q01();
  b5();
  ob1();
  var {
    asn1: z0,
    pki: C6
  } = X3;
  var sY1 = cjB.exports = X3.pkcs12 = X3.pkcs12 || {};
  var djB = {
    name: "ContentInfo",
    tagClass: z0.Class.UNIVERSAL,
    type: z0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "ContentInfo.contentType",
      tagClass: z0.Class.UNIVERSAL,
      type: z0.Type.OID,
      constructed: false,
      capture: "contentType"
    }, {
      name: "ContentInfo.content",
      tagClass: z0.Class.CONTEXT_SPECIFIC,
      constructed: true,
      captureAsn1: "content"
    }]
  };
  var Uz5 = {
    name: "PFX",
    tagClass: z0.Class.UNIVERSAL,
    type: z0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "PFX.version",
      tagClass: z0.Class.UNIVERSAL,
      type: z0.Type.INTEGER,
      constructed: false,
      capture: "version"
    }, djB, {
      name: "PFX.macData",
      tagClass: z0.Class.UNIVERSAL,
      type: z0.Type.SEQUENCE,
      constructed: true,
      optional: true,
      captureAsn1: "mac",
      value: [{
        name: "PFX.macData.mac",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Type.SEQUENCE,
        constructed: true,
        value: [{
          name: "PFX.macData.mac.digestAlgorithm",
          tagClass: z0.Class.UNIVERSAL,
          type: z0.Type.SEQUENCE,
          constructed: true,
          value: [{
            name: "PFX.macData.mac.digestAlgorithm.algorithm",
            tagClass: z0.Class.UNIVERSAL,
            type: z0.Type.OID,
            constructed: false,
            capture: "macAlgorithm"
          }, {
            name: "PFX.macData.mac.digestAlgorithm.parameters",
            tagClass: z0.Class.UNIVERSAL,
            captureAsn1: "macAlgorithmParameters"
          }]
        }, {
          name: "PFX.macData.mac.digest",
          tagClass: z0.Class.UNIVERSAL,
          type: z0.Type.OCTETSTRING,
          constructed: false,
          capture: "macDigest"
        }]
      }, {
        name: "PFX.macData.macSalt",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Type.OCTETSTRING,
        constructed: false,
        capture: "macSalt"
      }, {
        name: "PFX.macData.iterations",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Type.INTEGER,
        constructed: false,
        optional: true,
        capture: "macIterations"
      }]
    }]
  };
  var Ez5 = {
    name: "SafeBag",
    tagClass: z0.Class.UNIVERSAL,
    type: z0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "SafeBag.bagId",
      tagClass: z0.Class.UNIVERSAL,
      type: z0.Type.OID,
      constructed: false,
      capture: "bagId"
    }, {
      name: "SafeBag.bagValue",
      tagClass: z0.Class.CONTEXT_SPECIFIC,
      constructed: true,
      captureAsn1: "bagValue"
    }, {
      name: "SafeBag.bagAttributes",
      tagClass: z0.Class.UNIVERSAL,
      type: z0.Type.SET,
      constructed: true,
      optional: true,
      capture: "bagAttributes"
    }]
  };
  var $z5 = {
    name: "Attribute",
    tagClass: z0.Class.UNIVERSAL,
    type: z0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "Attribute.attrId",
      tagClass: z0.Class.UNIVERSAL,
      type: z0.Type.OID,
      constructed: false,
      capture: "oid"
    }, {
      name: "Attribute.attrValues",
      tagClass: z0.Class.UNIVERSAL,
      type: z0.Type.SET,
      constructed: true,
      capture: "values"
    }]
  };
  var wz5 = {
    name: "CertBag",
    tagClass: z0.Class.UNIVERSAL,
    type: z0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "CertBag.certId",
      tagClass: z0.Class.UNIVERSAL,
      type: z0.Type.OID,
      constructed: false,
      capture: "certId"
    }, {
      name: "CertBag.certValue",
      tagClass: z0.Class.CONTEXT_SPECIFIC,
      constructed: true,
      value: [{
        name: "CertBag.certValue[0]",
        tagClass: z0.Class.UNIVERSAL,
        type: z0.Class.OCTETSTRING,
        constructed: false,
        capture: "cert"
      }]
    }]
  };
  function aY1(A, B, Q, Z) {
    var G = [];
    for (var Y = 0; Y < A.length; Y++) {
      for (var I = 0; I < A[Y].safeBags.length; I++) {
        var W = A[Y].safeBags[I];
        if (Z !== undefined && W.type !== Z) {
          continue;
        }
        if (B === null) {
          G.push(W);
          continue;
        }
        if (W.attributes[B] !== undefined && W.attributes[B].indexOf(Q) >= 0) {
          G.push(W);
        }
      }
    }
    return G;
  }
  sY1.pkcs12FromAsn1 = function (A, B, Q) {
    if (typeof B === "string") {
      Q = B;
      B = true;
    } else if (B === undefined) {
      B = true;
    }
    var Z = {};
    var G = [];
    if (!z0.validate(A, Uz5, Z, G)) {
      var Y = new Error("Cannot read PKCS#12 PFX. ASN.1 object is not an PKCS#12 PFX.");
      Y.errors = Y;
      throw Y;
    }
    var I = {
      version: Z.version.charCodeAt(0),
      safeContents: [],
      getBags: function (C) {
        var w = {};
        var L;
        if ("localKeyId" in C) {
          L = C.localKeyId;
        } else if ("localKeyIdHex" in C) {
          L = X3.util.hexToBytes(C.localKeyIdHex);
        }
        if (L === undefined && !("friendlyName" in C) && "bagType" in C) {
          w[C.bagType] = aY1(I.safeContents, null, null, C.bagType);
        }
        if (L !== undefined) {
          w.localKeyId = aY1(I.safeContents, "localKeyId", L, C.bagType);
        }
        if ("friendlyName" in C) {
          w.friendlyName = aY1(I.safeContents, "friendlyName", C.friendlyName, C.bagType);
        }
        return w;
      },
      getBagsByFriendlyName: function (C, w) {
        return aY1(I.safeContents, "friendlyName", C, w);
      },
      getBagsByLocalKeyId: function (C, w) {
        return aY1(I.safeContents, "localKeyId", C, w);
      }
    };
    if (Z.version.charCodeAt(0) !== 3) {
      var Y = new Error("PKCS#12 PFX of version other than 3 not supported.");
      Y.version = Z.version.charCodeAt(0);
      throw Y;
    }
    if (z0.derToOid(Z.contentType) !== C6.oids.data) {
      var Y = new Error("Only PKCS#12 PFX in password integrity mode supported.");
      Y.oid = z0.derToOid(Z.contentType);
      throw Y;
    }
    var W = Z.content.value[0];
    if (W.tagClass !== z0.Class.UNIVERSAL || W.type !== z0.Type.OCTETSTRING) {
      throw new Error("PKCS#12 authSafe content data is not an OCTET STRING.");
    }
    W = cL0(W);
    if (Z.mac) {
      var J = null;
      var X = 0;
      var F = z0.derToOid(Z.macAlgorithm);
      switch (F) {
        case C6.oids.sha1:
          J = X3.md.sha1.create();
          X = 20;
          break;
        case C6.oids.sha256:
          J = X3.md.sha256.create();
          X = 32;
          break;
        case C6.oids.sha384:
          J = X3.md.sha384.create();
          X = 48;
          break;
        case C6.oids.sha512:
          J = X3.md.sha512.create();
          X = 64;
          break;
        case C6.oids.md5:
          J = X3.md.md5.create();
          X = 16;
          break;
      }
      if (J === null) {
        throw new Error("PKCS#12 uses unsupported MAC algorithm: " + F);
      }
      var V = new X3.util.ByteBuffer(Z.macSalt);
      var K = "macIterations" in Z ? parseInt(X3.util.bytesToHex(Z.macIterations), 16) : 1;
      var H = sY1.generateKey(Q, V, 3, K, X, J);
      var z = X3.hmac.create();
      z.start(J, H);
      z.update(W.value);
      var D = z.getMac();
      if (D.getBytes() !== Z.macDigest) {
        throw new Error("PKCS#12 MAC could not be verified. Invalid password?");
      }
    }
    qz5(I, W.value, B, Q);
    return I;
  };
  function cL0(A) {
    if (A.composed || A.constructed) {
      var B = X3.util.createBuffer();
      for (var Q = 0; Q < A.value.length; ++Q) {
        B.putBytes(A.value[Q].value);
      }
      A.composed = A.constructed = false;
      A.value = B.getBytes();
    }
    return A;
  }
  function qz5(A, B, Q, Z) {
    B = z0.fromDer(B, Q);
    if (B.tagClass !== z0.Class.UNIVERSAL || B.type !== z0.Type.SEQUENCE || B.constructed !== true) {
      throw new Error("PKCS#12 AuthenticatedSafe expected to be a SEQUENCE OF ContentInfo");
    }
    for (var G = 0; G < B.value.length; G++) {
      var Y = B.value[G];
      var I = {};
      var W = [];
      if (!z0.validate(Y, djB, I, W)) {
        var J = new Error("Cannot read ContentInfo.");
        J.errors = W;
        throw J;
      }
      var X = {
        encrypted: false
      };
      var F = null;
      var V = I.content.value[0];
      switch (z0.derToOid(I.contentType)) {
        case C6.oids.data:
          if (V.tagClass !== z0.Class.UNIVERSAL || V.type !== z0.Type.OCTETSTRING) {
            throw new Error("PKCS#12 SafeContents Data is not an OCTET STRING.");
          }
          F = cL0(V).value;
          break;
        case C6.oids.encryptedData:
          F = Nz5(V, Z);
          X.encrypted = true;
          break;
        default:
          var J = new Error("Unsupported PKCS#12 contentType.");
          J.contentType = z0.derToOid(I.contentType);
          throw J;
      }
      X.safeBags = Lz5(F, Q, Z);
      A.safeContents.push(X);
    }
  }
  function Nz5(A, B) {
    var Q = {};
    var Z = [];
    if (!z0.validate(A, X3.pkcs7.asn1.encryptedDataValidator, Q, Z)) {
      var G = new Error("Cannot read EncryptedContentInfo.");
      G.errors = Z;
      throw G;
    }
    var Y = z0.derToOid(Q.contentType);
    if (Y !== C6.oids.data) {
      var G = new Error("PKCS#12 EncryptedContentInfo ContentType is not Data.");
      G.oid = Y;
      throw G;
    }
    Y = z0.derToOid(Q.encAlgorithm);
    var I = C6.pbe.getCipher(Y, Q.encParameter, B);
    var W = cL0(Q.encryptedContentAsn1);
    var J = X3.util.createBuffer(W.value);
    I.update(J);
    if (!I.finish()) {
      throw new Error("Failed to decrypt PKCS#12 SafeContents.");
    }
    return I.output.getBytes();
  }
  function Lz5(A, B, Q) {
    if (!B && A.length === 0) {
      return [];
    }
    A = z0.fromDer(A, B);
    if (A.tagClass !== z0.Class.UNIVERSAL || A.type !== z0.Type.SEQUENCE || A.constructed !== true) {
      throw new Error("PKCS#12 SafeContents expected to be a SEQUENCE OF SafeBag.");
    }
    var Z = [];
    for (var G = 0; G < A.value.length; G++) {
      var Y = A.value[G];
      var I = {};
      var W = [];
      if (!z0.validate(Y, Ez5, I, W)) {
        var J = new Error("Cannot read SafeBag.");
        J.errors = W;
        throw J;
      }
      var X = {
        type: z0.derToOid(I.bagId),
        attributes: Mz5(I.bagAttributes)
      };
      Z.push(X);
      var F;
      var V;
      var K = I.bagValue.value[0];
      switch (X.type) {
        case C6.oids.pkcs8ShroudedKeyBag:
          K = C6.decryptPrivateKeyInfo(K, Q);
          if (K === null) {
            throw new Error("Unable to decrypt PKCS#8 ShroudedKeyBag, wrong password?");
          }
        case C6.oids.keyBag:
          try {
            X.key = C6.privateKeyFromAsn1(K);
          } catch (z) {
            X.key = null;
            X.asn1 = K;
          }
          continue;
        case C6.oids.certBag:
          F = wz5;
          V = function () {
            if (z0.derToOid(I.certId) !== C6.oids.x509Certificate) {
              var z = new Error("Unsupported certificate type, only X.509 supported.");
              z.oid = z0.derToOid(I.certId);
              throw z;
            }
            var D = z0.fromDer(I.cert, B);
            try {
              X.cert = C6.certificateFromAsn1(D, true);
            } catch (C) {
              X.cert = null;
              X.asn1 = D;
            }
          };
          break;
        default:
          var J = new Error("Unsupported PKCS#12 SafeBag type.");
          J.oid = X.type;
          throw J;
      }
      if (F !== undefined && !z0.validate(K, F, I, W)) {
        var J = new Error("Cannot read PKCS#12 " + F.name);
        J.errors = W;
        throw J;
      }
      V();
    }
    return Z;
  }
  function Mz5(A) {
    var B = {};
    if (A !== undefined) {
      for (var Q = 0; Q < A.length; ++Q) {
        var Z = {};
        var G = [];
        if (!z0.validate(A[Q], $z5, Z, G)) {
          var Y = new Error("Cannot read PKCS#12 BagAttribute.");
          Y.errors = G;
          throw Y;
        }
        var I = z0.derToOid(Z.oid);
        if (C6.oids[I] === undefined) {
          continue;
        }
        B[C6.oids[I]] = [];
        for (var W = 0; W < Z.values.length; ++W) {
          B[C6.oids[I]].push(Z.values[W].value);
        }
      }
    }
    return B;
  }
  sY1.toPkcs12Asn1 = function (A, B, Q, Z) {
    Z = Z || {};
    Z.saltSize = Z.saltSize || 8;
    Z.count = Z.count || 2048;
    Z.algorithm = Z.algorithm || Z.encAlgorithm || "aes128";
    if (!("useMac" in Z)) {
      Z.useMac = true;
    }
    if (!("localKeyId" in Z)) {
      Z.localKeyId = null;
    }
    if (!("generateLocalKeyId" in Z)) {
      Z.generateLocalKeyId = true;
    }
    var G = Z.localKeyId;
    var Y;
    if (G !== null) {
      G = X3.util.hexToBytes(G);
    } else if (Z.generateLocalKeyId) {
      if (B) {
        var I = X3.util.isArray(B) ? B[0] : B;
        if (typeof I === "string") {
          I = C6.certificateFromPem(I);
        }
        var W = X3.md.sha1.create();
        W.update(z0.toDer(C6.certificateToAsn1(I)).getBytes());
        G = W.digest().getBytes();
      } else {
        G = X3.random.getBytes(20);
      }
    }
    var J = [];
    if (G !== null) {
      J.push(z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.localKeyId).getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.SET, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, false, G)])]));
    }
    if ("friendlyName" in Z) {
      J.push(z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.friendlyName).getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.SET, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.BMPSTRING, false, Z.friendlyName)])]));
    }
    if (J.length > 0) {
      Y = z0.create(z0.Class.UNIVERSAL, z0.Type.SET, true, J);
    }
    var X = [];
    var F = [];
    if (B !== null) {
      if (X3.util.isArray(B)) {
        F = B;
      } else {
        F = [B];
      }
    }
    var V = [];
    for (var K = 0; K < F.length; ++K) {
      B = F[K];
      if (typeof B === "string") {
        B = C6.certificateFromPem(B);
      }
      var H = K === 0 ? Y : undefined;
      var z = C6.certificateToAsn1(B);
      var D = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.certBag).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.x509Certificate).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, false, z0.toDer(z).getBytes())])])]), H]);
      V.push(D);
    }
    if (V.length > 0) {
      var C = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, V);
      var w = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.data).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, false, z0.toDer(C).getBytes())])]);
      X.push(w);
    }
    var L = null;
    if (A !== null) {
      var N = C6.wrapRsaPrivateKey(C6.privateKeyToAsn1(A));
      if (Q === null) {
        L = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.keyBag).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, true, [N]), Y]);
      } else {
        L = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.pkcs8ShroudedKeyBag).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, true, [C6.encryptPrivateKeyInfo(N, Q, Z)]), Y]);
      }
      var T = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [L]);
      var M = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.data).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, false, z0.toDer(T).getBytes())])]);
      X.push(M);
    }
    var P = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, X);
    var _;
    if (Z.useMac) {
      var W = X3.md.sha1.create();
      var b = new X3.util.ByteBuffer(X3.random.getBytes(Z.saltSize));
      var j = Z.count;
      var A = sY1.generateKey(Q, b, 3, j, 20);
      var l = X3.hmac.create();
      l.start(W, A);
      l.update(z0.toDer(P).getBytes());
      var u = l.getMac();
      _ = z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.sha1).getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.NULL, false, "")]), z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, false, u.getBytes())]), z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, false, b.getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.INTEGER, false, z0.integerToDer(j).getBytes())]);
    }
    return z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.INTEGER, false, z0.integerToDer(3).getBytes()), z0.create(z0.Class.UNIVERSAL, z0.Type.SEQUENCE, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OID, false, z0.oidToDer(C6.oids.data).getBytes()), z0.create(z0.Class.CONTEXT_SPECIFIC, 0, true, [z0.create(z0.Class.UNIVERSAL, z0.Type.OCTETSTRING, false, z0.toDer(P).getBytes())])]), _]);
  };
  sY1.generateKey = X3.pbe.generatePkcs12Key;
}
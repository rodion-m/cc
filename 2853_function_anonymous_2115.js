(EM7, mjB) => {
  var fQ = _4();
  Ov();
  aw();
  lY1();
  pM();
  vjB();
  Rv();
  Vd();
  ab1();
  nY1();
  b5();
  var L1 = fQ.asn1;
  var E2 = mjB.exports = fQ.pki = fQ.pki || {};
  var w5 = E2.oids;
  var _G = {
    CN: w5.commonName,
    commonName: "CN",
    C: w5.countryName,
    countryName: "C",
    L: w5.localityName,
    localityName: "L",
    ST: w5.stateOrProvinceName,
    stateOrProvinceName: "ST",
    O: w5.organizationName,
    organizationName: "O",
    OU: w5.organizationalUnitName,
    organizationalUnitName: "OU",
    E: w5.emailAddress,
    emailAddress: "E"
  };
  var hjB = fQ.pki.rsa.publicKeyValidator;
  var Fz5 = {
    name: "Certificate",
    tagClass: L1.Class.UNIVERSAL,
    type: L1.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "Certificate.TBSCertificate",
      tagClass: L1.Class.UNIVERSAL,
      type: L1.Type.SEQUENCE,
      constructed: true,
      captureAsn1: "tbsCertificate",
      value: [{
        name: "Certificate.TBSCertificate.version",
        tagClass: L1.Class.CONTEXT_SPECIFIC,
        type: 0,
        constructed: true,
        optional: true,
        value: [{
          name: "Certificate.TBSCertificate.version.integer",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.INTEGER,
          constructed: false,
          capture: "certVersion"
        }]
      }, {
        name: "Certificate.TBSCertificate.serialNumber",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Type.INTEGER,
        constructed: false,
        capture: "certSerialNumber"
      }, {
        name: "Certificate.TBSCertificate.signature",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Type.SEQUENCE,
        constructed: true,
        value: [{
          name: "Certificate.TBSCertificate.signature.algorithm",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.OID,
          constructed: false,
          capture: "certinfoSignatureOid"
        }, {
          name: "Certificate.TBSCertificate.signature.parameters",
          tagClass: L1.Class.UNIVERSAL,
          optional: true,
          captureAsn1: "certinfoSignatureParams"
        }]
      }, {
        name: "Certificate.TBSCertificate.issuer",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Type.SEQUENCE,
        constructed: true,
        captureAsn1: "certIssuer"
      }, {
        name: "Certificate.TBSCertificate.validity",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Type.SEQUENCE,
        constructed: true,
        value: [{
          name: "Certificate.TBSCertificate.validity.notBefore (utc)",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.UTCTIME,
          constructed: false,
          optional: true,
          capture: "certValidity1UTCTime"
        }, {
          name: "Certificate.TBSCertificate.validity.notBefore (generalized)",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.GENERALIZEDTIME,
          constructed: false,
          optional: true,
          capture: "certValidity2GeneralizedTime"
        }, {
          name: "Certificate.TBSCertificate.validity.notAfter (utc)",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.UTCTIME,
          constructed: false,
          optional: true,
          capture: "certValidity3UTCTime"
        }, {
          name: "Certificate.TBSCertificate.validity.notAfter (generalized)",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.GENERALIZEDTIME,
          constructed: false,
          optional: true,
          capture: "certValidity4GeneralizedTime"
        }]
      }, {
        name: "Certificate.TBSCertificate.subject",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Type.SEQUENCE,
        constructed: true,
        captureAsn1: "certSubject"
      }, hjB, {
        name: "Certificate.TBSCertificate.issuerUniqueID",
        tagClass: L1.Class.CONTEXT_SPECIFIC,
        type: 1,
        constructed: true,
        optional: true,
        value: [{
          name: "Certificate.TBSCertificate.issuerUniqueID.id",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.BITSTRING,
          constructed: false,
          captureBitStringValue: "certIssuerUniqueId"
        }]
      }, {
        name: "Certificate.TBSCertificate.subjectUniqueID",
        tagClass: L1.Class.CONTEXT_SPECIFIC,
        type: 2,
        constructed: true,
        optional: true,
        value: [{
          name: "Certificate.TBSCertificate.subjectUniqueID.id",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.BITSTRING,
          constructed: false,
          captureBitStringValue: "certSubjectUniqueId"
        }]
      }, {
        name: "Certificate.TBSCertificate.extensions",
        tagClass: L1.Class.CONTEXT_SPECIFIC,
        type: 3,
        constructed: true,
        captureAsn1: "certExtensions",
        optional: true
      }]
    }, {
      name: "Certificate.signatureAlgorithm",
      tagClass: L1.Class.UNIVERSAL,
      type: L1.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "Certificate.signatureAlgorithm.algorithm",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Type.OID,
        constructed: false,
        capture: "certSignatureOid"
      }, {
        name: "Certificate.TBSCertificate.signature.parameters",
        tagClass: L1.Class.UNIVERSAL,
        optional: true,
        captureAsn1: "certSignatureParams"
      }]
    }, {
      name: "Certificate.signatureValue",
      tagClass: L1.Class.UNIVERSAL,
      type: L1.Type.BITSTRING,
      constructed: false,
      captureBitStringValue: "certSignature"
    }]
  };
  var Vz5 = {
    name: "rsapss",
    tagClass: L1.Class.UNIVERSAL,
    type: L1.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "rsapss.hashAlgorithm",
      tagClass: L1.Class.CONTEXT_SPECIFIC,
      type: 0,
      constructed: true,
      value: [{
        name: "rsapss.hashAlgorithm.AlgorithmIdentifier",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Class.SEQUENCE,
        constructed: true,
        optional: true,
        value: [{
          name: "rsapss.hashAlgorithm.AlgorithmIdentifier.algorithm",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.OID,
          constructed: false,
          capture: "hashOid"
        }]
      }]
    }, {
      name: "rsapss.maskGenAlgorithm",
      tagClass: L1.Class.CONTEXT_SPECIFIC,
      type: 1,
      constructed: true,
      value: [{
        name: "rsapss.maskGenAlgorithm.AlgorithmIdentifier",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Class.SEQUENCE,
        constructed: true,
        optional: true,
        value: [{
          name: "rsapss.maskGenAlgorithm.AlgorithmIdentifier.algorithm",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.OID,
          constructed: false,
          capture: "maskGenOid"
        }, {
          name: "rsapss.maskGenAlgorithm.AlgorithmIdentifier.params",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.SEQUENCE,
          constructed: true,
          value: [{
            name: "rsapss.maskGenAlgorithm.AlgorithmIdentifier.params.algorithm",
            tagClass: L1.Class.UNIVERSAL,
            type: L1.Type.OID,
            constructed: false,
            capture: "maskGenHashOid"
          }]
        }]
      }]
    }, {
      name: "rsapss.saltLength",
      tagClass: L1.Class.CONTEXT_SPECIFIC,
      type: 2,
      optional: true,
      value: [{
        name: "rsapss.saltLength.saltLength",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Class.INTEGER,
        constructed: false,
        capture: "saltLength"
      }]
    }, {
      name: "rsapss.trailerField",
      tagClass: L1.Class.CONTEXT_SPECIFIC,
      type: 3,
      optional: true,
      value: [{
        name: "rsapss.trailer.trailer",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Class.INTEGER,
        constructed: false,
        capture: "trailer"
      }]
    }]
  };
  var Kz5 = {
    name: "CertificationRequestInfo",
    tagClass: L1.Class.UNIVERSAL,
    type: L1.Type.SEQUENCE,
    constructed: true,
    captureAsn1: "certificationRequestInfo",
    value: [{
      name: "CertificationRequestInfo.integer",
      tagClass: L1.Class.UNIVERSAL,
      type: L1.Type.INTEGER,
      constructed: false,
      capture: "certificationRequestInfoVersion"
    }, {
      name: "CertificationRequestInfo.subject",
      tagClass: L1.Class.UNIVERSAL,
      type: L1.Type.SEQUENCE,
      constructed: true,
      captureAsn1: "certificationRequestInfoSubject"
    }, hjB, {
      name: "CertificationRequestInfo.attributes",
      tagClass: L1.Class.CONTEXT_SPECIFIC,
      type: 0,
      constructed: true,
      optional: true,
      capture: "certificationRequestInfoAttributes",
      value: [{
        name: "CertificationRequestInfo.attributes",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Type.SEQUENCE,
        constructed: true,
        value: [{
          name: "CertificationRequestInfo.attributes.type",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.OID,
          constructed: false
        }, {
          name: "CertificationRequestInfo.attributes.value",
          tagClass: L1.Class.UNIVERSAL,
          type: L1.Type.SET,
          constructed: true
        }]
      }]
    }]
  };
  var Hz5 = {
    name: "CertificationRequest",
    tagClass: L1.Class.UNIVERSAL,
    type: L1.Type.SEQUENCE,
    constructed: true,
    captureAsn1: "csr",
    value: [Kz5, {
      name: "CertificationRequest.signatureAlgorithm",
      tagClass: L1.Class.UNIVERSAL,
      type: L1.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "CertificationRequest.signatureAlgorithm.algorithm",
        tagClass: L1.Class.UNIVERSAL,
        type: L1.Type.OID,
        constructed: false,
        capture: "csrSignatureOid"
      }, {
        name: "CertificationRequest.signatureAlgorithm.parameters",
        tagClass: L1.Class.UNIVERSAL,
        optional: true,
        captureAsn1: "csrSignatureParams"
      }]
    }, {
      name: "CertificationRequest.signature",
      tagClass: L1.Class.UNIVERSAL,
      type: L1.Type.BITSTRING,
      constructed: false,
      captureBitStringValue: "csrSignature"
    }]
  };
  E2.RDNAttributesAsArray = function (A, B) {
    var Q = [];
    var Z;
    var G;
    var Y;
    for (var I = 0; I < A.value.length; ++I) {
      Z = A.value[I];
      for (var W = 0; W < Z.value.length; ++W) {
        Y = {};
        G = Z.value[W];
        Y.type = L1.derToOid(G.value[0].value);
        Y.value = G.value[1].value;
        Y.valueTagClass = G.value[1].type;
        if (Y.type in w5) {
          Y.name = w5[Y.type];
          if (Y.name in _G) {
            Y.shortName = _G[Y.name];
          }
        }
        if (B) {
          B.update(Y.type);
          B.update(Y.value);
        }
        Q.push(Y);
      }
    }
    return Q;
  };
  E2.CRIAttributesAsArray = function (A) {
    var B = [];
    for (var Q = 0; Q < A.length; ++Q) {
      var Z = A[Q];
      var G = L1.derToOid(Z.value[0].value);
      var Y = Z.value[1].value;
      for (var I = 0; I < Y.length; ++I) {
        var W = {
          type: G,
          value: Y[I].value,
          valueTagClass: Y[I].type
        };
        if (W.type in w5) {
          W.name = w5[W.type];
          if (W.name in _G) {
            W.shortName = _G[W.name];
          }
        }
        if (W.type === w5.extensionRequest) {
          W.extensions = [];
          for (var J = 0; J < W.value.length; ++J) {
            W.extensions.push(E2.certificateExtensionFromAsn1(W.value[J]));
          }
        }
        B.push(W);
      }
    }
    return B;
  };
  function Sv(A, B) {
    if (typeof B === "string") {
      B = {
        shortName: B
      };
    }
    var Q = null;
    var Z;
    for (var G = 0; Q === null && G < A.attributes.length; ++G) {
      Z = A.attributes[G];
      if (B.type && B.type === Z.type) {
        Q = Z;
      } else if (B.name && B.name === Z.name) {
        Q = Z;
      } else if (B.shortName && B.shortName === Z.shortName) {
        Q = Z;
      }
    }
    return Q;
  }
  function sb1(A, B, Q) {
    var Z = {};
    if (A !== w5["RSASSA-PSS"]) {
      return Z;
    }
    if (Q) {
      Z = {
        hash: {
          algorithmOid: w5.sha1
        },
        mgf: {
          algorithmOid: w5.mgf1,
          hash: {
            algorithmOid: w5.sha1
          }
        },
        saltLength: 20
      };
    }
    var G = {};
    var Y = [];
    if (!L1.validate(B, Vz5, G, Y)) {
      var I = new Error("Cannot read RSASSA-PSS parameter block.");
      I.errors = Y;
      throw I;
    }
    if (G.hashOid !== undefined) {
      Z.hash = Z.hash || {};
      Z.hash.algorithmOid = L1.derToOid(G.hashOid);
    }
    if (G.maskGenOid !== undefined) {
      Z.mgf = Z.mgf || {};
      Z.mgf.algorithmOid = L1.derToOid(G.maskGenOid);
      Z.mgf.hash = Z.mgf.hash || {};
      Z.mgf.hash.algorithmOid = L1.derToOid(G.maskGenHashOid);
    }
    if (G.saltLength !== undefined) {
      Z.saltLength = G.saltLength.charCodeAt(0);
    }
    return Z;
  }
  function rb1(A) {
    switch (w5[A.signatureOid]) {
      case "sha1WithRSAEncryption":
      case "sha1WithRSASignature":
        return fQ.md.sha1.create();
      case "md5WithRSAEncryption":
        return fQ.md.md5.create();
      case "sha256WithRSAEncryption":
        return fQ.md.sha256.create();
      case "sha384WithRSAEncryption":
        return fQ.md.sha384.create();
      case "sha512WithRSAEncryption":
        return fQ.md.sha512.create();
      case "RSASSA-PSS":
        return fQ.md.sha256.create();
      default:
        var B = new Error("Could not compute " + A.type + " digest. Unknown signature OID.");
        B.signatureOid = A.signatureOid;
        throw B;
    }
  }
  function gjB(A) {
    var B = A.certificate;
    var Q;
    switch (B.signatureOid) {
      case w5.sha1WithRSAEncryption:
      case w5.sha1WithRSASignature:
        break;
      case w5["RSASSA-PSS"]:
        var Z;
        var G;
        Z = w5[B.signatureParameters.mgf.hash.algorithmOid];
        if (Z === undefined || fQ.md[Z] === undefined) {
          var Y = new Error("Unsupported MGF hash function.");
          Y.oid = B.signatureParameters.mgf.hash.algorithmOid;
          Y.name = Z;
          throw Y;
        }
        G = w5[B.signatureParameters.mgf.algorithmOid];
        if (G === undefined || fQ.mgf[G] === undefined) {
          var Y = new Error("Unsupported MGF function.");
          Y.oid = B.signatureParameters.mgf.algorithmOid;
          Y.name = G;
          throw Y;
        }
        G = fQ.mgf[G].create(fQ.md[Z].create());
        Z = w5[B.signatureParameters.hash.algorithmOid];
        if (Z === undefined || fQ.md[Z] === undefined) {
          var Y = new Error("Unsupported RSASSA-PSS hash function.");
          Y.oid = B.signatureParameters.hash.algorithmOid;
          Y.name = Z;
          throw Y;
        }
        Q = fQ.pss.create(fQ.md[Z].create(), G, B.signatureParameters.saltLength);
        break;
    }
    return B.publicKey.verify(A.md.digest().getBytes(), A.signature, Q);
  }
  E2.certificateFromPem = function (A, B, Q) {
    var Z = fQ.pem.decode(A)[0];
    if (Z.type !== "CERTIFICATE" && Z.type !== "X509 CERTIFICATE" && Z.type !== "TRUSTED CERTIFICATE") {
      var G = new Error("Could not convert certificate from PEM; PEM header type is not \"CERTIFICATE\", \"X509 CERTIFICATE\", or \"TRUSTED CERTIFICATE\".");
      G.headerType = Z.type;
      throw G;
    }
    if (Z.procType && Z.procType.type === "ENCRYPTED") {
      throw new Error("Could not convert certificate from PEM; PEM is encrypted.");
    }
    var Y = L1.fromDer(Z.body, Q);
    return E2.certificateFromAsn1(Y, B);
  };
  E2.certificateToPem = function (A, B) {
    var Q = {
      type: "CERTIFICATE",
      body: L1.toDer(E2.certificateToAsn1(A)).getBytes()
    };
    return fQ.pem.encode(Q, {
      maxline: B
    });
  };
  E2.publicKeyFromPem = function (A) {
    var B = fQ.pem.decode(A)[0];
    if (B.type !== "PUBLIC KEY" && B.type !== "RSA PUBLIC KEY") {
      var Q = new Error("Could not convert public key from PEM; PEM header type is not \"PUBLIC KEY\" or \"RSA PUBLIC KEY\".");
      Q.headerType = B.type;
      throw Q;
    }
    if (B.procType && B.procType.type === "ENCRYPTED") {
      throw new Error("Could not convert public key from PEM; PEM is encrypted.");
    }
    var Z = L1.fromDer(B.body);
    return E2.publicKeyFromAsn1(Z);
  };
  E2.publicKeyToPem = function (A, B) {
    var Q = {
      type: "PUBLIC KEY",
      body: L1.toDer(E2.publicKeyToAsn1(A)).getBytes()
    };
    return fQ.pem.encode(Q, {
      maxline: B
    });
  };
  E2.publicKeyToRSAPublicKeyPem = function (A, B) {
    var Q = {
      type: "RSA PUBLIC KEY",
      body: L1.toDer(E2.publicKeyToRSAPublicKey(A)).getBytes()
    };
    return fQ.pem.encode(Q, {
      maxline: B
    });
  };
  E2.getPublicKeyFingerprint = function (A, B) {
    B = B || {};
    var Q = B.md || fQ.md.sha1.create();
    var Z = B.type || "RSAPublicKey";
    var G;
    switch (Z) {
      case "RSAPublicKey":
        G = L1.toDer(E2.publicKeyToRSAPublicKey(A)).getBytes();
        break;
      case "SubjectPublicKeyInfo":
        G = L1.toDer(E2.publicKeyToAsn1(A)).getBytes();
        break;
      default:
        throw new Error("Unknown fingerprint type \"" + B.type + "\".");
    }
    Q.start();
    Q.update(G);
    var Y = Q.digest();
    if (B.encoding === "hex") {
      var I = Y.toHex();
      if (B.delimiter) {
        return I.match(/.{2}/g).join(B.delimiter);
      }
      return I;
    } else if (B.encoding === "binary") {
      return Y.getBytes();
    } else if (B.encoding) {
      throw new Error("Unknown encoding \"" + B.encoding + "\".");
    }
    return Y;
  };
  E2.certificationRequestFromPem = function (A, B, Q) {
    var Z = fQ.pem.decode(A)[0];
    if (Z.type !== "CERTIFICATE REQUEST") {
      var G = new Error("Could not convert certification request from PEM; PEM header type is not \"CERTIFICATE REQUEST\".");
      G.headerType = Z.type;
      throw G;
    }
    if (Z.procType && Z.procType.type === "ENCRYPTED") {
      throw new Error("Could not convert certification request from PEM; PEM is encrypted.");
    }
    var Y = L1.fromDer(Z.body, Q);
    return E2.certificationRequestFromAsn1(Y, B);
  };
  E2.certificationRequestToPem = function (A, B) {
    var Q = {
      type: "CERTIFICATE REQUEST",
      body: L1.toDer(E2.certificationRequestToAsn1(A)).getBytes()
    };
    return fQ.pem.encode(Q, {
      maxline: B
    });
  };
  E2.createCertificate = function () {
    var A = {
      version: 2,
      serialNumber: "00",
      signatureOid: null,
      signature: null,
      siginfo: {}
    };
    A.siginfo.algorithmOid = null;
    A.validity = {};
    A.validity.notBefore = new Date();
    A.validity.notAfter = new Date();
    A.issuer = {};
    A.issuer.getField = function (B) {
      return Sv(A.issuer, B);
    };
    A.issuer.addField = function (B) {
      CE([B]);
      A.issuer.attributes.push(B);
    };
    A.issuer.attributes = [];
    A.issuer.hash = null;
    A.subject = {};
    A.subject.getField = function (B) {
      return Sv(A.subject, B);
    };
    A.subject.addField = function (B) {
      CE([B]);
      A.subject.attributes.push(B);
    };
    A.subject.attributes = [];
    A.subject.hash = null;
    A.extensions = [];
    A.publicKey = null;
    A.md = null;
    A.setSubject = function (B, Q) {
      CE(B);
      A.subject.attributes = B;
      delete A.subject.uniqueId;
      if (Q) {
        A.subject.uniqueId = Q;
      }
      A.subject.hash = null;
    };
    A.setIssuer = function (B, Q) {
      CE(B);
      A.issuer.attributes = B;
      delete A.issuer.uniqueId;
      if (Q) {
        A.issuer.uniqueId = Q;
      }
      A.issuer.hash = null;
    };
    A.setExtensions = function (B) {
      for (var Q = 0; Q < B.length; ++Q) {
        ujB(B[Q], {
          cert: A
        });
      }
      A.extensions = B;
    };
    A.getExtension = function (B) {
      if (typeof B === "string") {
        B = {
          name: B
        };
      }
      var Q = null;
      var Z;
      for (var G = 0; Q === null && G < A.extensions.length; ++G) {
        Z = A.extensions[G];
        if (B.id && Z.id === B.id) {
          Q = Z;
        } else if (B.name && Z.name === B.name) {
          Q = Z;
        }
      }
      return Q;
    };
    A.sign = function (B, Q) {
      A.md = Q || fQ.md.sha1.create();
      var Z = w5[A.md.algorithm + "WithRSAEncryption"];
      if (!Z) {
        var G = new Error("Could not compute certificate digest. Unknown message digest algorithm OID.");
        G.algorithm = A.md.algorithm;
        throw G;
      }
      A.signatureOid = A.siginfo.algorithmOid = Z;
      A.tbsCertificate = E2.getTBSCertificate(A);
      var Y = L1.toDer(A.tbsCertificate);
      A.md.update(Y.getBytes());
      A.signature = B.sign(A.md);
    };
    A.verify = function (B) {
      var Q = false;
      if (!A.issued(B)) {
        var Z = B.issuer;
        var G = A.subject;
        var Y = new Error("The parent certificate did not issue the given child certificate; the child certificate's issuer does not match the parent's subject.");
        Y.expectedIssuer = G.attributes;
        Y.actualIssuer = Z.attributes;
        throw Y;
      }
      var I = B.md;
      if (I === null) {
        I = rb1({
          signatureOid: B.signatureOid,
          type: "certificate"
        });
        var W = B.tbsCertificate || E2.getTBSCertificate(B);
        var J = L1.toDer(W);
        I.update(J.getBytes());
      }
      if (I !== null) {
        Q = gjB({
          certificate: A,
          md: I,
          signature: B.signature
        });
      }
      return Q;
    };
    A.isIssuer = function (B) {
      var Q = false;
      var Z = A.issuer;
      var G = B.subject;
      if (Z.hash && G.hash) {
        Q = Z.hash === G.hash;
      } else if (Z.attributes.length === G.attributes.length) {
        Q = true;
        var Y;
        var I;
        for (var W = 0; Q && W < Z.attributes.length; ++W) {
          Y = Z.attributes[W];
          I = G.attributes[W];
          if (Y.type !== I.type || Y.value !== I.value) {
            Q = false;
          }
        }
      }
      return Q;
    };
    A.issued = function (B) {
      return B.isIssuer(A);
    };
    A.generateSubjectKeyIdentifier = function () {
      return E2.getPublicKeyFingerprint(A.publicKey, {
        type: "RSAPublicKey"
      });
    };
    A.verifySubjectKeyIdentifier = function () {
      var B = w5.subjectKeyIdentifier;
      for (var Q = 0; Q < A.extensions.length; ++Q) {
        var Z = A.extensions[Q];
        if (Z.id === B) {
          var G = A.generateSubjectKeyIdentifier().getBytes();
          return fQ.util.hexToBytes(Z.subjectKeyIdentifier) === G;
        }
      }
      return false;
    };
    return A;
  };
  E2.certificateFromAsn1 = function (A, B) {
    var Q = {};
    var Z = [];
    if (!L1.validate(A, Fz5, Q, Z)) {
      var G = new Error("Cannot read X.509 certificate. ASN.1 object is not an X509v3 Certificate.");
      G.errors = Z;
      throw G;
    }
    var Y = L1.derToOid(Q.publicKeyOid);
    if (Y !== E2.oids.rsaEncryption) {
      throw new Error("Cannot read public key. OID is not RSA.");
    }
    var I = E2.createCertificate();
    I.version = Q.certVersion ? Q.certVersion.charCodeAt(0) : 0;
    var W = fQ.util.createBuffer(Q.certSerialNumber);
    I.serialNumber = W.toHex();
    I.signatureOid = fQ.asn1.derToOid(Q.certSignatureOid);
    I.signatureParameters = sb1(I.signatureOid, Q.certSignatureParams, true);
    I.siginfo.algorithmOid = fQ.asn1.derToOid(Q.certinfoSignatureOid);
    I.siginfo.parameters = sb1(I.siginfo.algorithmOid, Q.certinfoSignatureParams, false);
    I.signature = Q.certSignature;
    var J = [];
    if (Q.certValidity1UTCTime !== undefined) {
      J.push(L1.utcTimeToDate(Q.certValidity1UTCTime));
    }
    if (Q.certValidity2GeneralizedTime !== undefined) {
      J.push(L1.generalizedTimeToDate(Q.certValidity2GeneralizedTime));
    }
    if (Q.certValidity3UTCTime !== undefined) {
      J.push(L1.utcTimeToDate(Q.certValidity3UTCTime));
    }
    if (Q.certValidity4GeneralizedTime !== undefined) {
      J.push(L1.generalizedTimeToDate(Q.certValidity4GeneralizedTime));
    }
    if (J.length > 2) {
      throw new Error("Cannot read notBefore/notAfter validity times; more than two times were provided in the certificate.");
    }
    if (J.length < 2) {
      throw new Error("Cannot read notBefore/notAfter validity times; they were not provided as either UTCTime or GeneralizedTime.");
    }
    I.validity.notBefore = J[0];
    I.validity.notAfter = J[1];
    I.tbsCertificate = Q.tbsCertificate;
    if (B) {
      I.md = rb1({
        signatureOid: I.signatureOid,
        type: "certificate"
      });
      var X = L1.toDer(I.tbsCertificate);
      I.md.update(X.getBytes());
    }
    var F = fQ.md.sha1.create();
    var V = L1.toDer(Q.certIssuer);
    F.update(V.getBytes());
    I.issuer.getField = function (z) {
      return Sv(I.issuer, z);
    };
    I.issuer.addField = function (z) {
      CE([z]);
      I.issuer.attributes.push(z);
    };
    I.issuer.attributes = E2.RDNAttributesAsArray(Q.certIssuer);
    if (Q.certIssuerUniqueId) {
      I.issuer.uniqueId = Q.certIssuerUniqueId;
    }
    I.issuer.hash = F.digest().toHex();
    var K = fQ.md.sha1.create();
    var H = L1.toDer(Q.certSubject);
    K.update(H.getBytes());
    I.subject.getField = function (z) {
      return Sv(I.subject, z);
    };
    I.subject.addField = function (z) {
      CE([z]);
      I.subject.attributes.push(z);
    };
    I.subject.attributes = E2.RDNAttributesAsArray(Q.certSubject);
    if (Q.certSubjectUniqueId) {
      I.subject.uniqueId = Q.certSubjectUniqueId;
    }
    I.subject.hash = K.digest().toHex();
    if (Q.certExtensions) {
      I.extensions = E2.certificateExtensionsFromAsn1(Q.certExtensions);
    } else {
      I.extensions = [];
    }
    I.publicKey = E2.publicKeyFromAsn1(Q.subjectPublicKeyInfo);
    return I;
  };
  E2.certificateExtensionsFromAsn1 = function (A) {
    var B = [];
    for (var Q = 0; Q < A.value.length; ++Q) {
      var Z = A.value[Q];
      for (var G = 0; G < Z.value.length; ++G) {
        B.push(E2.certificateExtensionFromAsn1(Z.value[G]));
      }
    }
    return B;
  };
  E2.certificateExtensionFromAsn1 = function (A) {
    var B = {};
    B.id = L1.derToOid(A.value[0].value);
    B.critical = false;
    if (A.value[1].type === L1.Type.BOOLEAN) {
      B.critical = A.value[1].value.charCodeAt(0) !== 0;
      B.value = A.value[2].value;
    } else {
      B.value = A.value[1].value;
    }
    if (B.id in w5) {
      B.name = w5[B.id];
      if (B.name === "keyUsage") {
        var Q = L1.fromDer(B.value);
        var Z = 0;
        var G = 0;
        if (Q.value.length > 1) {
          Z = Q.value.charCodeAt(1);
          G = Q.value.length > 2 ? Q.value.charCodeAt(2) : 0;
        }
        B.digitalSignature = (Z & 128) === 128;
        B.nonRepudiation = (Z & 64) === 64;
        B.keyEncipherment = (Z & 32) === 32;
        B.dataEncipherment = (Z & 16) === 16;
        B.keyAgreement = (Z & 8) === 8;
        B.keyCertSign = (Z & 4) === 4;
        B.cRLSign = (Z & 2) === 2;
        B.encipherOnly = (Z & 1) === 1;
        B.decipherOnly = (G & 128) === 128;
      } else if (B.name === "basicConstraints") {
        var Q = L1.fromDer(B.value);
        if (Q.value.length > 0 && Q.value[0].type === L1.Type.BOOLEAN) {
          B.cA = Q.value[0].value.charCodeAt(0) !== 0;
        } else {
          B.cA = false;
        }
        var Y = null;
        if (Q.value.length > 0 && Q.value[0].type === L1.Type.INTEGER) {
          Y = Q.value[0].value;
        } else if (Q.value.length > 1) {
          Y = Q.value[1].value;
        }
        if (Y !== null) {
          B.pathLenConstraint = L1.derToInteger(Y);
        }
      } else if (B.name === "extKeyUsage") {
        var Q = L1.fromDer(B.value);
        for (var I = 0; I < Q.value.length; ++I) {
          var W = L1.derToOid(Q.value[I].value);
          if (W in w5) {
            B[w5[W]] = true;
          } else {
            B[W] = true;
          }
        }
      } else if (B.name === "nsCertType") {
        var Q = L1.fromDer(B.value);
        var Z = 0;
        if (Q.value.length > 1) {
          Z = Q.value.charCodeAt(1);
        }
        B.client = (Z & 128) === 128;
        B.server = (Z & 64) === 64;
        B.email = (Z & 32) === 32;
        B.objsign = (Z & 16) === 16;
        B.reserved = (Z & 8) === 8;
        B.sslCA = (Z & 4) === 4;
        B.emailCA = (Z & 2) === 2;
        B.objCA = (Z & 1) === 1;
      } else if (B.name === "subjectAltName" || B.name === "issuerAltName") {
        B.altNames = [];
        var J;
        var Q = L1.fromDer(B.value);
        for (var X = 0; X < Q.value.length; ++X) {
          J = Q.value[X];
          var F = {
            type: J.type,
            value: J.value
          };
          B.altNames.push(F);
          switch (J.type) {
            case 1:
            case 2:
            case 6:
              break;
            case 7:
              F.ip = fQ.util.bytesToIP(J.value);
              break;
            case 8:
              F.oid = L1.derToOid(J.value);
              break;
            default:
          }
        }
      } else if (B.name === "subjectKeyIdentifier") {
        var Q = L1.fromDer(B.value);
        B.subjectKeyIdentifier = fQ.util.bytesToHex(Q.value);
      }
    }
    return B;
  };
  E2.certificationRequestFromAsn1 = function (A, B) {
    var Q = {};
    var Z = [];
    if (!L1.validate(A, Hz5, Q, Z)) {
      var G = new Error("Cannot read PKCS#10 certificate request. ASN.1 object is not a PKCS#10 CertificationRequest.");
      G.errors = Z;
      throw G;
    }
    var Y = L1.derToOid(Q.publicKeyOid);
    if (Y !== E2.oids.rsaEncryption) {
      throw new Error("Cannot read public key. OID is not RSA.");
    }
    var I = E2.createCertificationRequest();
    I.version = Q.csrVersion ? Q.csrVersion.charCodeAt(0) : 0;
    I.signatureOid = fQ.asn1.derToOid(Q.csrSignatureOid);
    I.signatureParameters = sb1(I.signatureOid, Q.csrSignatureParams, true);
    I.siginfo.algorithmOid = fQ.asn1.derToOid(Q.csrSignatureOid);
    I.siginfo.parameters = sb1(I.siginfo.algorithmOid, Q.csrSignatureParams, false);
    I.signature = Q.csrSignature;
    I.certificationRequestInfo = Q.certificationRequestInfo;
    if (B) {
      I.md = rb1({
        signatureOid: I.signatureOid,
        type: "certification request"
      });
      var W = L1.toDer(I.certificationRequestInfo);
      I.md.update(W.getBytes());
    }
    var J = fQ.md.sha1.create();
    I.subject.getField = function (X) {
      return Sv(I.subject, X);
    };
    I.subject.addField = function (X) {
      CE([X]);
      I.subject.attributes.push(X);
    };
    I.subject.attributes = E2.RDNAttributesAsArray(Q.certificationRequestInfoSubject, J);
    I.subject.hash = J.digest().toHex();
    I.publicKey = E2.publicKeyFromAsn1(Q.subjectPublicKeyInfo);
    I.getAttribute = function (X) {
      return Sv(I, X);
    };
    I.addAttribute = function (X) {
      CE([X]);
      I.attributes.push(X);
    };
    I.attributes = E2.CRIAttributesAsArray(Q.certificationRequestInfoAttributes || []);
    return I;
  };
  E2.createCertificationRequest = function () {
    var A = {
      version: 0,
      signatureOid: null,
      signature: null,
      siginfo: {}
    };
    A.siginfo.algorithmOid = null;
    A.subject = {};
    A.subject.getField = function (B) {
      return Sv(A.subject, B);
    };
    A.subject.addField = function (B) {
      CE([B]);
      A.subject.attributes.push(B);
    };
    A.subject.attributes = [];
    A.subject.hash = null;
    A.publicKey = null;
    A.attributes = [];
    A.getAttribute = function (B) {
      return Sv(A, B);
    };
    A.addAttribute = function (B) {
      CE([B]);
      A.attributes.push(B);
    };
    A.md = null;
    A.setSubject = function (B) {
      CE(B);
      A.subject.attributes = B;
      A.subject.hash = null;
    };
    A.setAttributes = function (B) {
      CE(B);
      A.attributes = B;
    };
    A.sign = function (B, Q) {
      A.md = Q || fQ.md.sha1.create();
      var Z = w5[A.md.algorithm + "WithRSAEncryption"];
      if (!Z) {
        var G = new Error("Could not compute certification request digest. Unknown message digest algorithm OID.");
        G.algorithm = A.md.algorithm;
        throw G;
      }
      A.signatureOid = A.siginfo.algorithmOid = Z;
      A.certificationRequestInfo = E2.getCertificationRequestInfo(A);
      var Y = L1.toDer(A.certificationRequestInfo);
      A.md.update(Y.getBytes());
      A.signature = B.sign(A.md);
    };
    A.verify = function () {
      var B = false;
      var Q = A.md;
      if (Q === null) {
        Q = rb1({
          signatureOid: A.signatureOid,
          type: "certification request"
        });
        var Z = A.certificationRequestInfo || E2.getCertificationRequestInfo(A);
        var G = L1.toDer(Z);
        Q.update(G.getBytes());
      }
      if (Q !== null) {
        B = gjB({
          certificate: A,
          md: Q,
          signature: A.signature
        });
      }
      return B;
    };
    return A;
  };
  function Y01(A) {
    var B = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
    var Q;
    var Z;
    var G = A.attributes;
    for (var Y = 0; Y < G.length; ++Y) {
      Q = G[Y];
      var I = Q.value;
      var W = L1.Type.PRINTABLESTRING;
      if ("valueTagClass" in Q) {
        W = Q.valueTagClass;
        if (W === L1.Type.UTF8) {
          I = fQ.util.encodeUtf8(I);
        }
      }
      Z = L1.create(L1.Class.UNIVERSAL, L1.Type.SET, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(Q.type).getBytes()), L1.create(L1.Class.UNIVERSAL, W, false, I)])]);
      B.value.push(Z);
    }
    return B;
  }
  function CE(A) {
    var B;
    for (var Q = 0; Q < A.length; ++Q) {
      B = A[Q];
      if (typeof B.name === "undefined") {
        if (B.type && B.type in E2.oids) {
          B.name = E2.oids[B.type];
        } else if (B.shortName && B.shortName in _G) {
          B.name = E2.oids[_G[B.shortName]];
        }
      }
      if (typeof B.type === "undefined") {
        if (B.name && B.name in E2.oids) {
          B.type = E2.oids[B.name];
        } else {
          var Z = new Error("Attribute type not specified.");
          Z.attribute = B;
          throw Z;
        }
      }
      if (typeof B.shortName === "undefined") {
        if (B.name && B.name in _G) {
          B.shortName = _G[B.name];
        }
      }
      if (B.type === w5.extensionRequest) {
        B.valueConstructed = true;
        B.valueTagClass = L1.Type.SEQUENCE;
        if (!B.value && B.extensions) {
          B.value = [];
          for (var G = 0; G < B.extensions.length; ++G) {
            B.value.push(E2.certificateExtensionToAsn1(ujB(B.extensions[G])));
          }
        }
      }
      if (typeof B.value === "undefined") {
        var Z = new Error("Attribute value not specified.");
        Z.attribute = B;
        throw Z;
      }
    }
  }
  function ujB(A, B) {
    B = B || {};
    if (typeof A.name === "undefined") {
      if (A.id && A.id in E2.oids) {
        A.name = E2.oids[A.id];
      }
    }
    if (typeof A.id === "undefined") {
      if (A.name && A.name in E2.oids) {
        A.id = E2.oids[A.name];
      } else {
        var Q = new Error("Extension ID not specified.");
        Q.extension = A;
        throw Q;
      }
    }
    if (typeof A.value !== "undefined") {
      return A;
    }
    if (A.name === "keyUsage") {
      var Z = 0;
      var G = 0;
      var Y = 0;
      if (A.digitalSignature) {
        G |= 128;
        Z = 7;
      }
      if (A.nonRepudiation) {
        G |= 64;
        Z = 6;
      }
      if (A.keyEncipherment) {
        G |= 32;
        Z = 5;
      }
      if (A.dataEncipherment) {
        G |= 16;
        Z = 4;
      }
      if (A.keyAgreement) {
        G |= 8;
        Z = 3;
      }
      if (A.keyCertSign) {
        G |= 4;
        Z = 2;
      }
      if (A.cRLSign) {
        G |= 2;
        Z = 1;
      }
      if (A.encipherOnly) {
        G |= 1;
        Z = 0;
      }
      if (A.decipherOnly) {
        Y |= 128;
        Z = 7;
      }
      var I = String.fromCharCode(Z);
      if (Y !== 0) {
        I += String.fromCharCode(G) + String.fromCharCode(Y);
      } else if (G !== 0) {
        I += String.fromCharCode(G);
      }
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.BITSTRING, false, I);
    } else if (A.name === "basicConstraints") {
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
      if (A.cA) {
        A.value.value.push(L1.create(L1.Class.UNIVERSAL, L1.Type.BOOLEAN, false, String.fromCharCode(255)));
      }
      if ("pathLenConstraint" in A) {
        A.value.value.push(L1.create(L1.Class.UNIVERSAL, L1.Type.INTEGER, false, L1.integerToDer(A.pathLenConstraint).getBytes()));
      }
    } else if (A.name === "extKeyUsage") {
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
      var W = A.value.value;
      for (var J in A) {
        if (A[J] !== true) {
          continue;
        }
        if (J in w5) {
          W.push(L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(w5[J]).getBytes()));
        } else if (J.indexOf(".") !== -1) {
          W.push(L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(J).getBytes()));
        }
      }
    } else if (A.name === "nsCertType") {
      var Z = 0;
      var G = 0;
      if (A.client) {
        G |= 128;
        Z = 7;
      }
      if (A.server) {
        G |= 64;
        Z = 6;
      }
      if (A.email) {
        G |= 32;
        Z = 5;
      }
      if (A.objsign) {
        G |= 16;
        Z = 4;
      }
      if (A.reserved) {
        G |= 8;
        Z = 3;
      }
      if (A.sslCA) {
        G |= 4;
        Z = 2;
      }
      if (A.emailCA) {
        G |= 2;
        Z = 1;
      }
      if (A.objCA) {
        G |= 1;
        Z = 0;
      }
      var I = String.fromCharCode(Z);
      if (G !== 0) {
        I += String.fromCharCode(G);
      }
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.BITSTRING, false, I);
    } else if (A.name === "subjectAltName" || A.name === "issuerAltName") {
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
      var X;
      for (var F = 0; F < A.altNames.length; ++F) {
        X = A.altNames[F];
        var I = X.value;
        if (X.type === 7 && X.ip) {
          I = fQ.util.bytesFromIP(X.ip);
          if (I === null) {
            var Q = new Error("Extension \"ip\" value is not a valid IPv4 or IPv6 address.");
            Q.extension = A;
            throw Q;
          }
        } else if (X.type === 8) {
          if (X.oid) {
            I = L1.oidToDer(L1.oidToDer(X.oid));
          } else {
            I = L1.oidToDer(I);
          }
        }
        A.value.value.push(L1.create(L1.Class.CONTEXT_SPECIFIC, X.type, false, I));
      }
    } else if (A.name === "nsComment" && B.cert) {
      if (!/^[\x00-\x7F]*$/.test(A.comment) || A.comment.length < 1 || A.comment.length > 128) {
        throw new Error("Invalid \"nsComment\" content.");
      }
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.IA5STRING, false, A.comment);
    } else if (A.name === "subjectKeyIdentifier" && B.cert) {
      var V = B.cert.generateSubjectKeyIdentifier();
      A.subjectKeyIdentifier = V.toHex();
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.OCTETSTRING, false, V.getBytes());
    } else if (A.name === "authorityKeyIdentifier" && B.cert) {
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
      var W = A.value.value;
      if (A.keyIdentifier) {
        var K = A.keyIdentifier === true ? B.cert.generateSubjectKeyIdentifier().getBytes() : A.keyIdentifier;
        W.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 0, false, K));
      }
      if (A.authorityCertIssuer) {
        var H = [L1.create(L1.Class.CONTEXT_SPECIFIC, 4, true, [Y01(A.authorityCertIssuer === true ? B.cert.issuer : A.authorityCertIssuer)])];
        W.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 1, true, H));
      }
      if (A.serialNumber) {
        var z = fQ.util.hexToBytes(A.serialNumber === true ? B.cert.serialNumber : A.serialNumber);
        W.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 2, false, z));
      }
    } else if (A.name === "cRLDistributionPoints") {
      A.value = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
      var W = A.value.value;
      var D = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
      var C = L1.create(L1.Class.CONTEXT_SPECIFIC, 0, true, []);
      var X;
      for (var F = 0; F < A.altNames.length; ++F) {
        X = A.altNames[F];
        var I = X.value;
        if (X.type === 7 && X.ip) {
          I = fQ.util.bytesFromIP(X.ip);
          if (I === null) {
            var Q = new Error("Extension \"ip\" value is not a valid IPv4 or IPv6 address.");
            Q.extension = A;
            throw Q;
          }
        } else if (X.type === 8) {
          if (X.oid) {
            I = L1.oidToDer(L1.oidToDer(X.oid));
          } else {
            I = L1.oidToDer(I);
          }
        }
        C.value.push(L1.create(L1.Class.CONTEXT_SPECIFIC, X.type, false, I));
      }
      D.value.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 0, true, [C]));
      W.push(D);
    }
    if (typeof A.value === "undefined") {
      var Q = new Error("Extension value not specified.");
      Q.extension = A;
      throw Q;
    }
    return A;
  }
  function dL0(A, B) {
    switch (A) {
      case w5["RSASSA-PSS"]:
        var Q = [];
        if (B.hash.algorithmOid !== undefined) {
          Q.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 0, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(B.hash.algorithmOid).getBytes()), L1.create(L1.Class.UNIVERSAL, L1.Type.NULL, false, "")])]));
        }
        if (B.mgf.algorithmOid !== undefined) {
          Q.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 1, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(B.mgf.algorithmOid).getBytes()), L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(B.mgf.hash.algorithmOid).getBytes()), L1.create(L1.Class.UNIVERSAL, L1.Type.NULL, false, "")])])]));
        }
        if (B.saltLength !== undefined) {
          Q.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 2, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.INTEGER, false, L1.integerToDer(B.saltLength).getBytes())]));
        }
        return L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, Q);
      default:
        return L1.create(L1.Class.UNIVERSAL, L1.Type.NULL, false, "");
    }
  }
  function zz5(A) {
    var B = L1.create(L1.Class.CONTEXT_SPECIFIC, 0, true, []);
    if (A.attributes.length === 0) {
      return B;
    }
    var Q = A.attributes;
    for (var Z = 0; Z < Q.length; ++Z) {
      var G = Q[Z];
      var Y = G.value;
      var I = L1.Type.UTF8;
      if ("valueTagClass" in G) {
        I = G.valueTagClass;
      }
      if (I === L1.Type.UTF8) {
        Y = fQ.util.encodeUtf8(Y);
      }
      var W = false;
      if ("valueConstructed" in G) {
        W = G.valueConstructed;
      }
      var J = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(G.type).getBytes()), L1.create(L1.Class.UNIVERSAL, L1.Type.SET, true, [L1.create(L1.Class.UNIVERSAL, I, W, Y)])]);
      B.value.push(J);
    }
    return B;
  }
  var Dz5 = new Date("1950-01-01T00:00:00Z");
  var Cz5 = new Date("2050-01-01T00:00:00Z");
  function fjB(A) {
    if (A >= Dz5 && A < Cz5) {
      return L1.create(L1.Class.UNIVERSAL, L1.Type.UTCTIME, false, L1.dateToUtcTime(A));
    } else {
      return L1.create(L1.Class.UNIVERSAL, L1.Type.GENERALIZEDTIME, false, L1.dateToGeneralizedTime(A));
    }
  }
  E2.getTBSCertificate = function (A) {
    var B = fjB(A.validity.notBefore);
    var Q = fjB(A.validity.notAfter);
    var Z = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.CONTEXT_SPECIFIC, 0, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.INTEGER, false, L1.integerToDer(A.version).getBytes())]), L1.create(L1.Class.UNIVERSAL, L1.Type.INTEGER, false, fQ.util.hexToBytes(A.serialNumber)), L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(A.siginfo.algorithmOid).getBytes()), dL0(A.siginfo.algorithmOid, A.siginfo.parameters)]), Y01(A.issuer), L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [B, Q]), Y01(A.subject), E2.publicKeyToAsn1(A.publicKey)]);
    if (A.issuer.uniqueId) {
      Z.value.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 1, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.BITSTRING, false, String.fromCharCode(0) + A.issuer.uniqueId)]));
    }
    if (A.subject.uniqueId) {
      Z.value.push(L1.create(L1.Class.CONTEXT_SPECIFIC, 2, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.BITSTRING, false, String.fromCharCode(0) + A.subject.uniqueId)]));
    }
    if (A.extensions.length > 0) {
      Z.value.push(E2.certificateExtensionsToAsn1(A.extensions));
    }
    return Z;
  };
  E2.getCertificationRequestInfo = function (A) {
    var B = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.INTEGER, false, L1.integerToDer(A.version).getBytes()), Y01(A.subject), E2.publicKeyToAsn1(A.publicKey), zz5(A)]);
    return B;
  };
  E2.distinguishedNameToAsn1 = function (A) {
    return Y01(A);
  };
  E2.certificateToAsn1 = function (A) {
    var B = A.tbsCertificate || E2.getTBSCertificate(A);
    return L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [B, L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(A.signatureOid).getBytes()), dL0(A.signatureOid, A.signatureParameters)]), L1.create(L1.Class.UNIVERSAL, L1.Type.BITSTRING, false, String.fromCharCode(0) + A.signature)]);
  };
  E2.certificateExtensionsToAsn1 = function (A) {
    var B = L1.create(L1.Class.CONTEXT_SPECIFIC, 3, true, []);
    var Q = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
    B.value.push(Q);
    for (var Z = 0; Z < A.length; ++Z) {
      Q.value.push(E2.certificateExtensionToAsn1(A[Z]));
    }
    return B;
  };
  E2.certificateExtensionToAsn1 = function (A) {
    var B = L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, []);
    B.value.push(L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(A.id).getBytes()));
    if (A.critical) {
      B.value.push(L1.create(L1.Class.UNIVERSAL, L1.Type.BOOLEAN, false, String.fromCharCode(255)));
    }
    var Q = A.value;
    if (typeof A.value !== "string") {
      Q = L1.toDer(Q).getBytes();
    }
    B.value.push(L1.create(L1.Class.UNIVERSAL, L1.Type.OCTETSTRING, false, Q));
    return B;
  };
  E2.certificationRequestToAsn1 = function (A) {
    var B = A.certificationRequestInfo || E2.getCertificationRequestInfo(A);
    return L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [B, L1.create(L1.Class.UNIVERSAL, L1.Type.SEQUENCE, true, [L1.create(L1.Class.UNIVERSAL, L1.Type.OID, false, L1.oidToDer(A.signatureOid).getBytes()), dL0(A.signatureOid, A.signatureParameters)]), L1.create(L1.Class.UNIVERSAL, L1.Type.BITSTRING, false, String.fromCharCode(0) + A.signature)]);
  };
  E2.createCaStore = function (A) {
    var B = {
      certs: {}
    };
    B.getIssuer = function (I) {
      var W = Q(I.issuer);
      return W;
    };
    B.addCertificate = function (I) {
      if (typeof I === "string") {
        I = fQ.pki.certificateFromPem(I);
      }
      Z(I.subject);
      if (!B.hasCertificate(I)) {
        if (I.subject.hash in B.certs) {
          var W = B.certs[I.subject.hash];
          if (!fQ.util.isArray(W)) {
            W = [W];
          }
          W.push(I);
          B.certs[I.subject.hash] = W;
        } else {
          B.certs[I.subject.hash] = I;
        }
      }
    };
    B.hasCertificate = function (I) {
      if (typeof I === "string") {
        I = fQ.pki.certificateFromPem(I);
      }
      var W = Q(I.subject);
      if (!W) {
        return false;
      }
      if (!fQ.util.isArray(W)) {
        W = [W];
      }
      var J = L1.toDer(E2.certificateToAsn1(I)).getBytes();
      for (var X = 0; X < W.length; ++X) {
        var F = L1.toDer(E2.certificateToAsn1(W[X])).getBytes();
        if (J === F) {
          return true;
        }
      }
      return false;
    };
    B.listAllCertificates = function () {
      var I = [];
      for (var W in B.certs) {
        if (B.certs.hasOwnProperty(W)) {
          var J = B.certs[W];
          if (!fQ.util.isArray(J)) {
            I.push(J);
          } else {
            for (var X = 0; X < J.length; ++X) {
              I.push(J[X]);
            }
          }
        }
      }
      return I;
    };
    B.removeCertificate = function (I) {
      var W;
      if (typeof I === "string") {
        I = fQ.pki.certificateFromPem(I);
      }
      Z(I.subject);
      if (!B.hasCertificate(I)) {
        return null;
      }
      var J = Q(I.subject);
      if (!fQ.util.isArray(J)) {
        W = B.certs[I.subject.hash];
        delete B.certs[I.subject.hash];
        return W;
      }
      var X = L1.toDer(E2.certificateToAsn1(I)).getBytes();
      for (var F = 0; F < J.length; ++F) {
        var V = L1.toDer(E2.certificateToAsn1(J[F])).getBytes();
        if (X === V) {
          W = J[F];
          J.splice(F, 1);
        }
      }
      if (J.length === 0) {
        delete B.certs[I.subject.hash];
      }
      return W;
    };
    function Q(I) {
      Z(I);
      return B.certs[I.hash] || null;
    }
    function Z(I) {
      if (!I.hash) {
        var W = fQ.md.sha1.create();
        I.attributes = E2.RDNAttributesAsArray(Y01(I), W);
        I.hash = W.digest().toHex();
      }
    }
    if (A) {
      for (var G = 0; G < A.length; ++G) {
        var Y = A[G];
        B.addCertificate(Y);
      }
    }
    return B;
  };
  E2.certificateError = {
    bad_certificate: "forge.pki.BadCertificate",
    unsupported_certificate: "forge.pki.UnsupportedCertificate",
    certificate_revoked: "forge.pki.CertificateRevoked",
    certificate_expired: "forge.pki.CertificateExpired",
    certificate_unknown: "forge.pki.CertificateUnknown",
    unknown_ca: "forge.pki.UnknownCertificateAuthority"
  };
  E2.verifyCertificateChain = function (A, B, Q) {
    if (typeof Q === "function") {
      Q = {
        verify: Q
      };
    }
    Q = Q || {};
    B = B.slice(0);
    var Z = B.slice(0);
    var G = Q.validityCheckDate;
    if (typeof G === "undefined") {
      G = new Date();
    }
    var Y = true;
    var I = null;
    var W = 0;
    do {
      var J = B.shift();
      var X = null;
      var F = false;
      if (G) {
        if (G < J.validity.notBefore || G > J.validity.notAfter) {
          I = {
            message: "Certificate is not valid yet or has expired.",
            error: E2.certificateError.certificate_expired,
            notBefore: J.validity.notBefore,
            notAfter: J.validity.notAfter,
            now: G
          };
        }
      }
      if (I === null) {
        X = B[0] || A.getIssuer(J);
        if (X === null) {
          if (J.isIssuer(J)) {
            F = true;
            X = J;
          }
        }
        if (X) {
          var V = X;
          if (!fQ.util.isArray(V)) {
            V = [V];
          }
          var K = false;
          while (!K && V.length > 0) {
            X = V.shift();
            try {
              K = X.verify(J);
            } catch (M) {}
          }
          if (!K) {
            I = {
              message: "Certificate signature is invalid.",
              error: E2.certificateError.bad_certificate
            };
          }
        }
        if (I === null && (!X || F) && !A.hasCertificate(J)) {
          I = {
            message: "Certificate is not trusted.",
            error: E2.certificateError.unknown_ca
          };
        }
      }
      if (I === null && X && !J.isIssuer(X)) {
        I = {
          message: "Certificate issuer is invalid.",
          error: E2.certificateError.bad_certificate
        };
      }
      if (I === null) {
        var H = {
          keyUsage: true,
          basicConstraints: true
        };
        for (var z = 0; I === null && z < J.extensions.length; ++z) {
          var D = J.extensions[z];
          if (D.critical && !(D.name in H)) {
            I = {
              message: "Certificate has an unsupported critical extension.",
              error: E2.certificateError.unsupported_certificate
            };
          }
        }
      }
      if (I === null && (!Y || B.length === 0 && (!X || F))) {
        var C = J.getExtension("basicConstraints");
        var w = J.getExtension("keyUsage");
        if (w !== null) {
          if (!w.keyCertSign || C === null) {
            I = {
              message: "Certificate keyUsage or basicConstraints conflict or indicate that the certificate is not a CA. If the certificate is the only one in the chain or isn't the first then the certificate must be a valid CA.",
              error: E2.certificateError.bad_certificate
            };
          }
        }
        if (I === null && C !== null && !C.cA) {
          I = {
            message: "Certificate basicConstraints indicates the certificate is not a CA.",
            error: E2.certificateError.bad_certificate
          };
        }
        if (I === null && w !== null && "pathLenConstraint" in C) {
          var L = W - 1;
          if (L > C.pathLenConstraint) {
            I = {
              message: "Certificate basicConstraints pathLenConstraint violated.",
              error: E2.certificateError.bad_certificate
            };
          }
        }
      }
      var N = I === null ? true : I.error;
      var T = Q.verify ? Q.verify(N, W, Z) : N;
      if (T === true) {
        I = null;
      } else {
        if (N === true) {
          I = {
            message: "The application rejected the certificate.",
            error: E2.certificateError.bad_certificate
          };
        }
        if (T || T === 0) {
          if (typeof T === "object" && !fQ.util.isArray(T)) {
            if (T.message) {
              I.message = T.message;
            }
            if (T.error) {
              I.error = T.error;
            }
          } else if (typeof T === "string") {
            I.error = T;
          }
        }
        throw I;
      }
      Y = false;
      ++W;
    } while (B.length > 0);
    return true;
  };
}
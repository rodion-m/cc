(SM7, PyB) => {
  var v2 = _4();
  Ov();
  aw();
  lY1();
  Rv();
  Vd();
  uL0();
  HE();
  b5();
  ob1();
  var M0 = v2.asn1;
  var kV = PyB.exports = v2.pkcs7 = v2.pkcs7 || {};
  kV.messageFromPem = function (A) {
    var B = v2.pem.decode(A)[0];
    if (B.type !== "PKCS7") {
      var Q = new Error("Could not convert PKCS#7 message from PEM; PEM header type is not \"PKCS#7\".");
      Q.headerType = B.type;
      throw Q;
    }
    if (B.procType && B.procType.type === "ENCRYPTED") {
      throw new Error("Could not convert PKCS#7 message from PEM; PEM is encrypted.");
    }
    var Z = M0.fromDer(B.body);
    return kV.messageFromAsn1(Z);
  };
  kV.messageToPem = function (A, B) {
    var Q = {
      type: "PKCS7",
      body: M0.toDer(A.toAsn1()).getBytes()
    };
    return v2.pem.encode(Q, {
      maxline: B
    });
  };
  kV.messageFromAsn1 = function (A) {
    var B = {};
    var Q = [];
    if (!M0.validate(A, kV.asn1.contentInfoValidator, B, Q)) {
      var Z = new Error("Cannot read PKCS#7 message. ASN.1 object is not an PKCS#7 ContentInfo.");
      Z.errors = Q;
      throw Z;
    }
    var G = M0.derToOid(B.contentType);
    var Y;
    switch (G) {
      case v2.pki.oids.envelopedData:
        Y = kV.createEnvelopedData();
        break;
      case v2.pki.oids.encryptedData:
        Y = kV.createEncryptedData();
        break;
      case v2.pki.oids.signedData:
        Y = kV.createSignedData();
        break;
      default:
        throw new Error("Cannot read PKCS#7 message. ContentType with OID " + G + " is not (yet) supported.");
    }
    Y.fromAsn1(B.content.value[0]);
    return Y;
  };
  kV.createSignedData = function () {
    var A = null;
    A = {
      type: v2.pki.oids.signedData,
      version: 1,
      certificates: [],
      crls: [],
      signers: [],
      digestAlgorithmIdentifiers: [],
      contentInfo: null,
      signerInfos: [],
      fromAsn1: function (Z) {
        DM0(A, Z, kV.asn1.signedDataValidator);
        A.certificates = [];
        A.crls = [];
        A.digestAlgorithmIdentifiers = [];
        A.contentInfo = null;
        A.signerInfos = [];
        if (A.rawCapture.certificates) {
          var G = A.rawCapture.certificates.value;
          for (var Y = 0; Y < G.length; ++Y) {
            A.certificates.push(v2.pki.certificateFromAsn1(G[Y]));
          }
        }
      },
      toAsn1: function () {
        if (!A.contentInfo) {
          A.sign();
        }
        var Z = [];
        for (var G = 0; G < A.certificates.length; ++G) {
          Z.push(v2.pki.certificateToAsn1(A.certificates[G]));
        }
        var Y = [];
        var I = M0.create(M0.Class.CONTEXT_SPECIFIC, 0, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.INTEGER, false, M0.integerToDer(A.version).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.SET, true, A.digestAlgorithmIdentifiers), A.contentInfo])]);
        if (Z.length > 0) {
          I.value[0].value.push(M0.create(M0.Class.CONTEXT_SPECIFIC, 0, true, Z));
        }
        if (Y.length > 0) {
          I.value[0].value.push(M0.create(M0.Class.CONTEXT_SPECIFIC, 1, true, Y));
        }
        I.value[0].value.push(M0.create(M0.Class.UNIVERSAL, M0.Type.SET, true, A.signerInfos));
        return M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(A.type).getBytes()), I]);
      },
      addSigner: function (Z) {
        var {
          issuer: G,
          serialNumber: Y
        } = Z;
        if (Z.certificate) {
          var I = Z.certificate;
          if (typeof I === "string") {
            I = v2.pki.certificateFromPem(I);
          }
          G = I.issuer.attributes;
          Y = I.serialNumber;
        }
        var W = Z.key;
        if (!W) {
          throw new Error("Could not add PKCS#7 signer; no private key specified.");
        }
        if (typeof W === "string") {
          W = v2.pki.privateKeyFromPem(W);
        }
        var J = Z.digestAlgorithm || v2.pki.oids.sha1;
        switch (J) {
          case v2.pki.oids.sha1:
          case v2.pki.oids.sha256:
          case v2.pki.oids.sha384:
          case v2.pki.oids.sha512:
          case v2.pki.oids.md5:
            break;
          default:
            throw new Error("Could not add PKCS#7 signer; unknown message digest algorithm: " + J);
        }
        var X = Z.authenticatedAttributes || [];
        if (X.length > 0) {
          var F = false;
          var V = false;
          for (var K = 0; K < X.length; ++K) {
            var H = X[K];
            if (!F && H.type === v2.pki.oids.contentType) {
              F = true;
              if (V) {
                break;
              }
              continue;
            }
            if (!V && H.type === v2.pki.oids.messageDigest) {
              V = true;
              if (F) {
                break;
              }
              continue;
            }
          }
          if (!F || !V) {
            throw new Error("Invalid signer.authenticatedAttributes. If signer.authenticatedAttributes is specified, then it must contain at least two attributes, PKCS #9 content-type and PKCS #9 message-digest.");
          }
        }
        A.signers.push({
          key: W,
          version: 1,
          issuer: G,
          serialNumber: Y,
          digestAlgorithm: J,
          signatureAlgorithm: v2.pki.oids.rsaEncryption,
          signature: null,
          authenticatedAttributes: X,
          unauthenticatedAttributes: []
        });
      },
      sign: function (Z) {
        Z = Z || {};
        if (typeof A.content !== "object" || A.contentInfo === null) {
          A.contentInfo = M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(v2.pki.oids.data).getBytes())]);
          if ("content" in A) {
            var G;
            if (A.content instanceof v2.util.ByteBuffer) {
              G = A.content.bytes();
            } else if (typeof A.content === "string") {
              G = v2.util.encodeUtf8(A.content);
            }
            if (Z.detached) {
              A.detachedContent = M0.create(M0.Class.UNIVERSAL, M0.Type.OCTETSTRING, false, G);
            } else {
              A.contentInfo.value.push(M0.create(M0.Class.CONTEXT_SPECIFIC, 0, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OCTETSTRING, false, G)]));
            }
          }
        }
        if (A.signers.length === 0) {
          return;
        }
        var Y = B();
        Q(Y);
      },
      verify: function () {
        throw new Error("PKCS#7 signature verification not yet implemented.");
      },
      addCertificate: function (Z) {
        if (typeof Z === "string") {
          Z = v2.pki.certificateFromPem(Z);
        }
        A.certificates.push(Z);
      },
      addCertificateRevokationList: function (Z) {
        throw new Error("PKCS#7 CRL support not yet implemented.");
      }
    };
    return A;
    function B() {
      var Z = {};
      for (var G = 0; G < A.signers.length; ++G) {
        var Y = A.signers[G];
        var I = Y.digestAlgorithm;
        if (!(I in Z)) {
          Z[I] = v2.md[v2.pki.oids[I]].create();
        }
        if (Y.authenticatedAttributes.length === 0) {
          Y.md = Z[I];
        } else {
          Y.md = v2.md[v2.pki.oids[I]].create();
        }
      }
      A.digestAlgorithmIdentifiers = [];
      for (var I in Z) {
        A.digestAlgorithmIdentifiers.push(M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(I).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.NULL, false, "")]));
      }
      return Z;
    }
    function Q(Z) {
      var G;
      if (A.detachedContent) {
        G = A.detachedContent;
      } else {
        G = A.contentInfo.value[1];
        G = G.value[0];
      }
      if (!G) {
        throw new Error("Could not sign PKCS#7 message; there is no content to sign.");
      }
      var Y = M0.derToOid(A.contentInfo.value[0].value);
      var I = M0.toDer(G);
      I.getByte();
      M0.getBerValueLength(I);
      I = I.getBytes();
      for (var W in Z) {
        Z[W].start().update(I);
      }
      var J = new Date();
      for (var X = 0; X < A.signers.length; ++X) {
        var F = A.signers[X];
        if (F.authenticatedAttributes.length === 0) {
          if (Y !== v2.pki.oids.data) {
            throw new Error("Invalid signer; authenticatedAttributes must be present when the ContentInfo content type is not PKCS#7 Data.");
          }
        } else {
          F.authenticatedAttributesAsn1 = M0.create(M0.Class.CONTEXT_SPECIFIC, 0, true, []);
          var V = M0.create(M0.Class.UNIVERSAL, M0.Type.SET, true, []);
          for (var K = 0; K < F.authenticatedAttributes.length; ++K) {
            var H = F.authenticatedAttributes[K];
            if (H.type === v2.pki.oids.messageDigest) {
              H.value = Z[F.digestAlgorithm].digest();
            } else if (H.type === v2.pki.oids.signingTime) {
              if (!H.value) {
                H.value = J;
              }
            }
            V.value.push(zM0(H));
            F.authenticatedAttributesAsn1.value.push(zM0(H));
          }
          I = M0.toDer(V).getBytes();
          F.md.start().update(I);
        }
        F.signature = F.key.sign(F.md, "RSASSA-PKCS1-V1_5");
      }
      A.signerInfos = $D5(A.signers);
    }
  };
  kV.createEncryptedData = function () {
    var A = null;
    A = {
      type: v2.pki.oids.encryptedData,
      version: 0,
      encryptedContent: {
        algorithm: v2.pki.oids["aes256-CBC"]
      },
      fromAsn1: function (B) {
        DM0(A, B, kV.asn1.encryptedDataValidator);
      },
      decrypt: function (B) {
        if (B !== undefined) {
          A.encryptedContent.key = B;
        }
        TyB(A);
      }
    };
    return A;
  };
  kV.createEnvelopedData = function () {
    var A = null;
    A = {
      type: v2.pki.oids.envelopedData,
      version: 0,
      recipients: [],
      encryptedContent: {
        algorithm: v2.pki.oids["aes256-CBC"]
      },
      fromAsn1: function (B) {
        var Q = DM0(A, B, kV.asn1.envelopedDataValidator);
        A.recipients = CD5(Q.recipientInfos.value);
      },
      toAsn1: function () {
        return M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(A.type).getBytes()), M0.create(M0.Class.CONTEXT_SPECIFIC, 0, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.INTEGER, false, M0.integerToDer(A.version).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.SET, true, UD5(A.recipients)), M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, wD5(A.encryptedContent))])])]);
      },
      findRecipient: function (B) {
        var Q = B.issuer.attributes;
        for (var Z = 0; Z < A.recipients.length; ++Z) {
          var G = A.recipients[Z];
          var Y = G.issuer;
          if (G.serialNumber !== B.serialNumber) {
            continue;
          }
          if (Y.length !== Q.length) {
            continue;
          }
          var I = true;
          for (var W = 0; W < Q.length; ++W) {
            if (Y[W].type !== Q[W].type || Y[W].value !== Q[W].value) {
              I = false;
              break;
            }
          }
          if (I) {
            return G;
          }
        }
        return null;
      },
      decrypt: function (B, Q) {
        if (A.encryptedContent.key === undefined && B !== undefined && Q !== undefined) {
          switch (B.encryptedContent.algorithm) {
            case v2.pki.oids.rsaEncryption:
            case v2.pki.oids.desCBC:
              var Z = Q.decrypt(B.encryptedContent.content);
              A.encryptedContent.key = v2.util.createBuffer(Z);
              break;
            default:
              throw new Error("Unsupported asymmetric cipher, OID " + B.encryptedContent.algorithm);
          }
        }
        TyB(A);
      },
      addRecipient: function (B) {
        A.recipients.push({
          version: 0,
          issuer: B.issuer.attributes,
          serialNumber: B.serialNumber,
          encryptedContent: {
            algorithm: v2.pki.oids.rsaEncryption,
            key: B.publicKey
          }
        });
      },
      encrypt: function (B, Q) {
        if (A.encryptedContent.content === undefined) {
          Q = Q || A.encryptedContent.algorithm;
          B = B || A.encryptedContent.key;
          var Z;
          var G;
          var Y;
          switch (Q) {
            case v2.pki.oids["aes128-CBC"]:
              Z = 16;
              G = 16;
              Y = v2.aes.createEncryptionCipher;
              break;
            case v2.pki.oids["aes192-CBC"]:
              Z = 24;
              G = 16;
              Y = v2.aes.createEncryptionCipher;
              break;
            case v2.pki.oids["aes256-CBC"]:
              Z = 32;
              G = 16;
              Y = v2.aes.createEncryptionCipher;
              break;
            case v2.pki.oids["des-EDE3-CBC"]:
              Z = 24;
              G = 8;
              Y = v2.des.createEncryptionCipher;
              break;
            default:
              throw new Error("Unsupported symmetric cipher, OID " + Q);
          }
          if (B === undefined) {
            B = v2.util.createBuffer(v2.random.getBytes(Z));
          } else if (B.length() != Z) {
            throw new Error("Symmetric key has wrong length; got " + B.length() + " bytes, expected " + Z + ".");
          }
          A.encryptedContent.algorithm = Q;
          A.encryptedContent.key = B;
          A.encryptedContent.parameter = v2.util.createBuffer(v2.random.getBytes(G));
          var I = Y(B);
          I.start(A.encryptedContent.parameter.copy());
          I.update(A.content);
          if (!I.finish()) {
            throw new Error("Symmetric encryption failed.");
          }
          A.encryptedContent.content = I.output;
        }
        for (var W = 0; W < A.recipients.length; ++W) {
          var J = A.recipients[W];
          if (J.encryptedContent.content !== undefined) {
            continue;
          }
          switch (J.encryptedContent.algorithm) {
            case v2.pki.oids.rsaEncryption:
              J.encryptedContent.content = J.encryptedContent.key.encrypt(A.encryptedContent.key.data);
              break;
            default:
              throw new Error("Unsupported asymmetric cipher, OID " + J.encryptedContent.algorithm);
          }
        }
      }
    };
    return A;
  };
  function zD5(A) {
    var B = {};
    var Q = [];
    if (!M0.validate(A, kV.asn1.recipientInfoValidator, B, Q)) {
      var Z = new Error("Cannot read PKCS#7 RecipientInfo. ASN.1 object is not an PKCS#7 RecipientInfo.");
      Z.errors = Q;
      throw Z;
    }
    return {
      version: B.version.charCodeAt(0),
      issuer: v2.pki.RDNAttributesAsArray(B.issuer),
      serialNumber: v2.util.createBuffer(B.serial).toHex(),
      encryptedContent: {
        algorithm: M0.derToOid(B.encAlgorithm),
        parameter: B.encParameter ? B.encParameter.value : undefined,
        content: B.encKey
      }
    };
  }
  function DD5(A) {
    return M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.INTEGER, false, M0.integerToDer(A.version).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [v2.pki.distinguishedNameToAsn1({
      attributes: A.issuer
    }), M0.create(M0.Class.UNIVERSAL, M0.Type.INTEGER, false, v2.util.hexToBytes(A.serialNumber))]), M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(A.encryptedContent.algorithm).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.NULL, false, "")]), M0.create(M0.Class.UNIVERSAL, M0.Type.OCTETSTRING, false, A.encryptedContent.content)]);
  }
  function CD5(A) {
    var B = [];
    for (var Q = 0; Q < A.length; ++Q) {
      B.push(zD5(A[Q]));
    }
    return B;
  }
  function UD5(A) {
    var B = [];
    for (var Q = 0; Q < A.length; ++Q) {
      B.push(DD5(A[Q]));
    }
    return B;
  }
  function ED5(A) {
    var B = M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.INTEGER, false, M0.integerToDer(A.version).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [v2.pki.distinguishedNameToAsn1({
      attributes: A.issuer
    }), M0.create(M0.Class.UNIVERSAL, M0.Type.INTEGER, false, v2.util.hexToBytes(A.serialNumber))]), M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(A.digestAlgorithm).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.NULL, false, "")])]);
    if (A.authenticatedAttributesAsn1) {
      B.value.push(A.authenticatedAttributesAsn1);
    }
    B.value.push(M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(A.signatureAlgorithm).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.NULL, false, "")]));
    B.value.push(M0.create(M0.Class.UNIVERSAL, M0.Type.OCTETSTRING, false, A.signature));
    if (A.unauthenticatedAttributes.length > 0) {
      var Q = M0.create(M0.Class.CONTEXT_SPECIFIC, 1, true, []);
      for (var Z = 0; Z < A.unauthenticatedAttributes.length; ++Z) {
        var G = A.unauthenticatedAttributes[Z];
        Q.values.push(zM0(G));
      }
      B.value.push(Q);
    }
    return B;
  }
  function $D5(A) {
    var B = [];
    for (var Q = 0; Q < A.length; ++Q) {
      B.push(ED5(A[Q]));
    }
    return B;
  }
  function zM0(A) {
    var B;
    if (A.type === v2.pki.oids.contentType) {
      B = M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(A.value).getBytes());
    } else if (A.type === v2.pki.oids.messageDigest) {
      B = M0.create(M0.Class.UNIVERSAL, M0.Type.OCTETSTRING, false, A.value.bytes());
    } else if (A.type === v2.pki.oids.signingTime) {
      var Q = new Date("1950-01-01T00:00:00Z");
      var Z = new Date("2050-01-01T00:00:00Z");
      var G = A.value;
      if (typeof G === "string") {
        var Y = Date.parse(G);
        if (!isNaN(Y)) {
          G = new Date(Y);
        } else if (G.length === 13) {
          G = M0.utcTimeToDate(G);
        } else {
          G = M0.generalizedTimeToDate(G);
        }
      }
      if (G >= Q && G < Z) {
        B = M0.create(M0.Class.UNIVERSAL, M0.Type.UTCTIME, false, M0.dateToUtcTime(G));
      } else {
        B = M0.create(M0.Class.UNIVERSAL, M0.Type.GENERALIZEDTIME, false, M0.dateToGeneralizedTime(G));
      }
    }
    return M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(A.type).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.SET, true, [B])]);
  }
  function wD5(A) {
    return [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(v2.pki.oids.data).getBytes()), M0.create(M0.Class.UNIVERSAL, M0.Type.SEQUENCE, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OID, false, M0.oidToDer(A.algorithm).getBytes()), !A.parameter ? undefined : M0.create(M0.Class.UNIVERSAL, M0.Type.OCTETSTRING, false, A.parameter.getBytes())]), M0.create(M0.Class.CONTEXT_SPECIFIC, 0, true, [M0.create(M0.Class.UNIVERSAL, M0.Type.OCTETSTRING, false, A.content.getBytes())])];
  }
  function DM0(A, B, Q) {
    var Z = {};
    var G = [];
    if (!M0.validate(B, Q, Z, G)) {
      var Y = new Error("Cannot read PKCS#7 message. ASN.1 object is not a supported PKCS#7 message.");
      Y.errors = Y;
      throw Y;
    }
    var I = M0.derToOid(Z.contentType);
    if (I !== v2.pki.oids.data) {
      throw new Error("Unsupported PKCS#7 message. Only wrapped ContentType Data supported.");
    }
    if (Z.encryptedContent) {
      var W = "";
      if (v2.util.isArray(Z.encryptedContent)) {
        for (var J = 0; J < Z.encryptedContent.length; ++J) {
          if (Z.encryptedContent[J].type !== M0.Type.OCTETSTRING) {
            throw new Error("Malformed PKCS#7 message, expecting encrypted content constructed of only OCTET STRING objects.");
          }
          W += Z.encryptedContent[J].value;
        }
      } else {
        W = Z.encryptedContent;
      }
      A.encryptedContent = {
        algorithm: M0.derToOid(Z.encAlgorithm),
        parameter: v2.util.createBuffer(Z.encParameter.value),
        content: v2.util.createBuffer(W)
      };
    }
    if (Z.content) {
      var W = "";
      if (v2.util.isArray(Z.content)) {
        for (var J = 0; J < Z.content.length; ++J) {
          if (Z.content[J].type !== M0.Type.OCTETSTRING) {
            throw new Error("Malformed PKCS#7 message, expecting content constructed of only OCTET STRING objects.");
          }
          W += Z.content[J].value;
        }
      } else {
        W = Z.content;
      }
      A.content = v2.util.createBuffer(W);
    }
    A.version = Z.version.charCodeAt(0);
    A.rawCapture = Z;
    return Z;
  }
  function TyB(A) {
    if (A.encryptedContent.key === undefined) {
      throw new Error("Symmetric key not available.");
    }
    if (A.content === undefined) {
      var B;
      switch (A.encryptedContent.algorithm) {
        case v2.pki.oids["aes128-CBC"]:
        case v2.pki.oids["aes192-CBC"]:
        case v2.pki.oids["aes256-CBC"]:
          B = v2.aes.createDecryptionCipher(A.encryptedContent.key);
          break;
        case v2.pki.oids.desCBC:
        case v2.pki.oids["des-EDE3-CBC"]:
          B = v2.des.createDecryptionCipher(A.encryptedContent.key);
          break;
        default:
          throw new Error("Unsupported symmetric cipher, OID " + A.encryptedContent.algorithm);
      }
      B.start(A.encryptedContent.parameter);
      B.update(A.encryptedContent.content);
      if (!B.finish()) {
        throw new Error("Symmetric decryption failed.");
      }
      A.content = B.output;
    }
  }
}
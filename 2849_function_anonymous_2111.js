(zM7, kjB) => {
  var Z01 = _4();
  aw();
  b5();
  var e2 = Z01.asn1;
  var G01 = kjB.exports = Z01.pkcs7asn1 = Z01.pkcs7asn1 || {};
  Z01.pkcs7 = Z01.pkcs7 || {};
  Z01.pkcs7.asn1 = G01;
  var jjB = {
    name: "ContentInfo",
    tagClass: e2.Class.UNIVERSAL,
    type: e2.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "ContentInfo.ContentType",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.OID,
      constructed: false,
      capture: "contentType"
    }, {
      name: "ContentInfo.content",
      tagClass: e2.Class.CONTEXT_SPECIFIC,
      type: 0,
      constructed: true,
      optional: true,
      captureAsn1: "content"
    }]
  };
  G01.contentInfoValidator = jjB;
  var yjB = {
    name: "EncryptedContentInfo",
    tagClass: e2.Class.UNIVERSAL,
    type: e2.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "EncryptedContentInfo.contentType",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.OID,
      constructed: false,
      capture: "contentType"
    }, {
      name: "EncryptedContentInfo.contentEncryptionAlgorithm",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "EncryptedContentInfo.contentEncryptionAlgorithm.algorithm",
        tagClass: e2.Class.UNIVERSAL,
        type: e2.Type.OID,
        constructed: false,
        capture: "encAlgorithm"
      }, {
        name: "EncryptedContentInfo.contentEncryptionAlgorithm.parameter",
        tagClass: e2.Class.UNIVERSAL,
        captureAsn1: "encParameter"
      }]
    }, {
      name: "EncryptedContentInfo.encryptedContent",
      tagClass: e2.Class.CONTEXT_SPECIFIC,
      type: 0,
      capture: "encryptedContent",
      captureAsn1: "encryptedContentAsn1"
    }]
  };
  G01.envelopedDataValidator = {
    name: "EnvelopedData",
    tagClass: e2.Class.UNIVERSAL,
    type: e2.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "EnvelopedData.Version",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.INTEGER,
      constructed: false,
      capture: "version"
    }, {
      name: "EnvelopedData.RecipientInfos",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SET,
      constructed: true,
      captureAsn1: "recipientInfos"
    }].concat(yjB)
  };
  G01.encryptedDataValidator = {
    name: "EncryptedData",
    tagClass: e2.Class.UNIVERSAL,
    type: e2.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "EncryptedData.Version",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.INTEGER,
      constructed: false,
      capture: "version"
    }].concat(yjB)
  };
  var Wz5 = {
    name: "SignerInfo",
    tagClass: e2.Class.UNIVERSAL,
    type: e2.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "SignerInfo.version",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.INTEGER,
      constructed: false
    }, {
      name: "SignerInfo.issuerAndSerialNumber",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "SignerInfo.issuerAndSerialNumber.issuer",
        tagClass: e2.Class.UNIVERSAL,
        type: e2.Type.SEQUENCE,
        constructed: true,
        captureAsn1: "issuer"
      }, {
        name: "SignerInfo.issuerAndSerialNumber.serialNumber",
        tagClass: e2.Class.UNIVERSAL,
        type: e2.Type.INTEGER,
        constructed: false,
        capture: "serial"
      }]
    }, {
      name: "SignerInfo.digestAlgorithm",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "SignerInfo.digestAlgorithm.algorithm",
        tagClass: e2.Class.UNIVERSAL,
        type: e2.Type.OID,
        constructed: false,
        capture: "digestAlgorithm"
      }, {
        name: "SignerInfo.digestAlgorithm.parameter",
        tagClass: e2.Class.UNIVERSAL,
        constructed: false,
        captureAsn1: "digestParameter",
        optional: true
      }]
    }, {
      name: "SignerInfo.authenticatedAttributes",
      tagClass: e2.Class.CONTEXT_SPECIFIC,
      type: 0,
      constructed: true,
      optional: true,
      capture: "authenticatedAttributes"
    }, {
      name: "SignerInfo.digestEncryptionAlgorithm",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SEQUENCE,
      constructed: true,
      capture: "signatureAlgorithm"
    }, {
      name: "SignerInfo.encryptedDigest",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.OCTETSTRING,
      constructed: false,
      capture: "signature"
    }, {
      name: "SignerInfo.unauthenticatedAttributes",
      tagClass: e2.Class.CONTEXT_SPECIFIC,
      type: 1,
      constructed: true,
      optional: true,
      capture: "unauthenticatedAttributes"
    }]
  };
  G01.signedDataValidator = {
    name: "SignedData",
    tagClass: e2.Class.UNIVERSAL,
    type: e2.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "SignedData.Version",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.INTEGER,
      constructed: false,
      capture: "version"
    }, {
      name: "SignedData.DigestAlgorithms",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SET,
      constructed: true,
      captureAsn1: "digestAlgorithms"
    }, jjB, {
      name: "SignedData.Certificates",
      tagClass: e2.Class.CONTEXT_SPECIFIC,
      type: 0,
      optional: true,
      captureAsn1: "certificates"
    }, {
      name: "SignedData.CertificateRevocationLists",
      tagClass: e2.Class.CONTEXT_SPECIFIC,
      type: 1,
      optional: true,
      captureAsn1: "crls"
    }, {
      name: "SignedData.SignerInfos",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SET,
      capture: "signerInfos",
      optional: true,
      value: [Wz5]
    }]
  };
  G01.recipientInfoValidator = {
    name: "RecipientInfo",
    tagClass: e2.Class.UNIVERSAL,
    type: e2.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "RecipientInfo.version",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.INTEGER,
      constructed: false,
      capture: "version"
    }, {
      name: "RecipientInfo.issuerAndSerial",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "RecipientInfo.issuerAndSerial.issuer",
        tagClass: e2.Class.UNIVERSAL,
        type: e2.Type.SEQUENCE,
        constructed: true,
        captureAsn1: "issuer"
      }, {
        name: "RecipientInfo.issuerAndSerial.serialNumber",
        tagClass: e2.Class.UNIVERSAL,
        type: e2.Type.INTEGER,
        constructed: false,
        capture: "serial"
      }]
    }, {
      name: "RecipientInfo.keyEncryptionAlgorithm",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "RecipientInfo.keyEncryptionAlgorithm.algorithm",
        tagClass: e2.Class.UNIVERSAL,
        type: e2.Type.OID,
        constructed: false,
        capture: "encAlgorithm"
      }, {
        name: "RecipientInfo.keyEncryptionAlgorithm.parameter",
        tagClass: e2.Class.UNIVERSAL,
        constructed: false,
        captureAsn1: "encParameter",
        optional: true
      }]
    }, {
      name: "RecipientInfo.encryptedKey",
      tagClass: e2.Class.UNIVERSAL,
      type: e2.Type.OCTETSTRING,
      constructed: false,
      capture: "encKey"
    }]
  };
}
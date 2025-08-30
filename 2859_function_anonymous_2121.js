tz5 => {
  var oz5 = _4();
  aw();
  var eW = oz5.asn1;
  tz5.privateKeyValidator = {
    name: "PrivateKeyInfo",
    tagClass: eW.Class.UNIVERSAL,
    type: eW.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "PrivateKeyInfo.version",
      tagClass: eW.Class.UNIVERSAL,
      type: eW.Type.INTEGER,
      constructed: false,
      capture: "privateKeyVersion"
    }, {
      name: "PrivateKeyInfo.privateKeyAlgorithm",
      tagClass: eW.Class.UNIVERSAL,
      type: eW.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "AlgorithmIdentifier.algorithm",
        tagClass: eW.Class.UNIVERSAL,
        type: eW.Type.OID,
        constructed: false,
        capture: "privateKeyOid"
      }]
    }, {
      name: "PrivateKeyInfo",
      tagClass: eW.Class.UNIVERSAL,
      type: eW.Type.OCTETSTRING,
      constructed: false,
      capture: "privateKey"
    }]
  };
  tz5.publicKeyValidator = {
    name: "SubjectPublicKeyInfo",
    tagClass: eW.Class.UNIVERSAL,
    type: eW.Type.SEQUENCE,
    constructed: true,
    captureAsn1: "subjectPublicKeyInfo",
    value: [{
      name: "SubjectPublicKeyInfo.AlgorithmIdentifier",
      tagClass: eW.Class.UNIVERSAL,
      type: eW.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "AlgorithmIdentifier.algorithm",
        tagClass: eW.Class.UNIVERSAL,
        type: eW.Type.OID,
        constructed: false,
        capture: "publicKeyOid"
      }]
    }, {
      tagClass: eW.Class.UNIVERSAL,
      type: eW.Type.BITSTRING,
      constructed: false,
      composed: true,
      captureBitStringValue: "ed25519PublicKey"
    }]
  };
}
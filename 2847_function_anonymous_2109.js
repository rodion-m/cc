(KM7, OjB) => {
  var bQ = _4();
  aw();
  iY1();
  Rv();
  xL0();
  bL0();
  HE();
  b5();
  if (typeof B5 === "undefined") {
    B5 = bQ.jsbn.BigInteger;
  }
  var B5;
  var fL0 = bQ.util.isNodejs ? X1("crypto") : null;
  var l0 = bQ.asn1;
  var DE = bQ.util;
  bQ.pki = bQ.pki || {};
  OjB.exports = bQ.pki.rsa = bQ.rsa = bQ.rsa || {};
  var I4 = bQ.pki;
  var aH5 = [6, 4, 2, 4, 2, 4, 6, 2];
  var sH5 = {
    name: "PrivateKeyInfo",
    tagClass: l0.Class.UNIVERSAL,
    type: l0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "PrivateKeyInfo.version",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyVersion"
    }, {
      name: "PrivateKeyInfo.privateKeyAlgorithm",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "AlgorithmIdentifier.algorithm",
        tagClass: l0.Class.UNIVERSAL,
        type: l0.Type.OID,
        constructed: false,
        capture: "privateKeyOid"
      }]
    }, {
      name: "PrivateKeyInfo",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.OCTETSTRING,
      constructed: false,
      capture: "privateKey"
    }]
  };
  var rH5 = {
    name: "RSAPrivateKey",
    tagClass: l0.Class.UNIVERSAL,
    type: l0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "RSAPrivateKey.version",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyVersion"
    }, {
      name: "RSAPrivateKey.modulus",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyModulus"
    }, {
      name: "RSAPrivateKey.publicExponent",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyPublicExponent"
    }, {
      name: "RSAPrivateKey.privateExponent",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyPrivateExponent"
    }, {
      name: "RSAPrivateKey.prime1",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyPrime1"
    }, {
      name: "RSAPrivateKey.prime2",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyPrime2"
    }, {
      name: "RSAPrivateKey.exponent1",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyExponent1"
    }, {
      name: "RSAPrivateKey.exponent2",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyExponent2"
    }, {
      name: "RSAPrivateKey.coefficient",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "privateKeyCoefficient"
    }]
  };
  var oH5 = {
    name: "RSAPublicKey",
    tagClass: l0.Class.UNIVERSAL,
    type: l0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "RSAPublicKey.modulus",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "publicKeyModulus"
    }, {
      name: "RSAPublicKey.exponent",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.INTEGER,
      constructed: false,
      capture: "publicKeyExponent"
    }]
  };
  var tH5 = bQ.pki.rsa.publicKeyValidator = {
    name: "SubjectPublicKeyInfo",
    tagClass: l0.Class.UNIVERSAL,
    type: l0.Type.SEQUENCE,
    constructed: true,
    captureAsn1: "subjectPublicKeyInfo",
    value: [{
      name: "SubjectPublicKeyInfo.AlgorithmIdentifier",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "AlgorithmIdentifier.algorithm",
        tagClass: l0.Class.UNIVERSAL,
        type: l0.Type.OID,
        constructed: false,
        capture: "publicKeyOid"
      }]
    }, {
      name: "SubjectPublicKeyInfo.subjectPublicKey",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.BITSTRING,
      constructed: false,
      value: [{
        name: "SubjectPublicKeyInfo.subjectPublicKey.RSAPublicKey",
        tagClass: l0.Class.UNIVERSAL,
        type: l0.Type.SEQUENCE,
        constructed: true,
        optional: true,
        captureAsn1: "rsaPublicKey"
      }]
    }]
  };
  var eH5 = {
    name: "DigestInfo",
    tagClass: l0.Class.UNIVERSAL,
    type: l0.Type.SEQUENCE,
    constructed: true,
    value: [{
      name: "DigestInfo.DigestAlgorithm",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.SEQUENCE,
      constructed: true,
      value: [{
        name: "DigestInfo.DigestAlgorithm.algorithmIdentifier",
        tagClass: l0.Class.UNIVERSAL,
        type: l0.Type.OID,
        constructed: false,
        capture: "algorithmIdentifier"
      }, {
        name: "DigestInfo.DigestAlgorithm.parameters",
        tagClass: l0.Class.UNIVERSAL,
        type: l0.Type.NULL,
        capture: "parameters",
        optional: true,
        constructed: false
      }]
    }, {
      name: "DigestInfo.digest",
      tagClass: l0.Class.UNIVERSAL,
      type: l0.Type.OCTETSTRING,
      constructed: false,
      capture: "digest"
    }]
  };
  function Az5(A) {
    var B;
    if (A.algorithm in I4.oids) {
      B = I4.oids[A.algorithm];
    } else {
      var Q = new Error("Unknown message digest algorithm.");
      Q.algorithm = A.algorithm;
      throw Q;
    }
    var Z = l0.oidToDer(B).getBytes();
    var G = l0.create(l0.Class.UNIVERSAL, l0.Type.SEQUENCE, true, []);
    var Y = l0.create(l0.Class.UNIVERSAL, l0.Type.SEQUENCE, true, []);
    Y.value.push(l0.create(l0.Class.UNIVERSAL, l0.Type.OID, false, Z));
    Y.value.push(l0.create(l0.Class.UNIVERSAL, l0.Type.NULL, false, ""));
    var I = l0.create(l0.Class.UNIVERSAL, l0.Type.OCTETSTRING, false, A.digest().getBytes());
    G.value.push(Y);
    G.value.push(I);
    return l0.toDer(G).getBytes();
  }
  function LjB(A, B, Q) {
    if (Q) {
      return A.modPow(B.e, B.n);
    }
    if (!B.p || !B.q) {
      return A.modPow(B.d, B.n);
    }
    if (!B.dP) {
      B.dP = B.d.mod(B.p.subtract(B5.ONE));
    }
    if (!B.dQ) {
      B.dQ = B.d.mod(B.q.subtract(B5.ONE));
    }
    if (!B.qInv) {
      B.qInv = B.q.modInverse(B.p);
    }
    var Z;
    do {
      Z = new B5(bQ.util.bytesToHex(bQ.random.getBytes(B.n.bitLength() / 8)), 16);
    } while (Z.compareTo(B.n) >= 0 || !Z.gcd(B.n).equals(B5.ONE));
    A = A.multiply(Z.modPow(B.e, B.n)).mod(B.n);
    var G = A.mod(B.p).modPow(B.dP, B.p);
    var Y = A.mod(B.q).modPow(B.dQ, B.q);
    while (G.compareTo(Y) < 0) {
      G = G.add(B.p);
    }
    var I = G.subtract(Y).multiply(B.qInv).mod(B.p).multiply(B.q).add(Y);
    I = I.multiply(Z.modInverse(B.n)).mod(B.n);
    return I;
  }
  I4.rsa.encrypt = function (A, B, Q) {
    var Z = Q;
    var G;
    var Y = Math.ceil(B.n.bitLength() / 8);
    if (Q !== false && Q !== true) {
      Z = Q === 2;
      G = MjB(A, B, Q);
    } else {
      G = bQ.util.createBuffer();
      G.putBytes(A);
    }
    var I = new B5(G.toHex(), 16);
    var W = LjB(I, B, Z);
    var J = W.toString(16);
    var X = bQ.util.createBuffer();
    var F = Y - Math.ceil(J.length / 2);
    while (F > 0) {
      X.putByte(0);
      --F;
    }
    X.putBytes(bQ.util.hexToBytes(J));
    return X.getBytes();
  };
  I4.rsa.decrypt = function (A, B, Q, Z) {
    var G = Math.ceil(B.n.bitLength() / 8);
    if (A.length !== G) {
      var Y = new Error("Encrypted message length is invalid.");
      Y.length = A.length;
      Y.expected = G;
      throw Y;
    }
    var I = new B5(bQ.util.createBuffer(A).toHex(), 16);
    if (I.compareTo(B.n) >= 0) {
      throw new Error("Encrypted message is invalid.");
    }
    var W = LjB(I, B, Q);
    var J = W.toString(16);
    var X = bQ.util.createBuffer();
    var F = G - Math.ceil(J.length / 2);
    while (F > 0) {
      X.putByte(0);
      --F;
    }
    X.putBytes(bQ.util.hexToBytes(J));
    if (Z !== false) {
      return ib1(X.getBytes(), B, Q);
    }
    return X.getBytes();
  };
  I4.rsa.createKeyPairGenerationState = function (A, B, Q) {
    if (typeof A === "string") {
      A = parseInt(A, 10);
    }
    A = A || 2048;
    Q = Q || {};
    var Z = Q.prng || bQ.random;
    var G = {
      nextBytes: function (W) {
        var J = Z.getBytesSync(W.length);
        for (var X = 0; X < W.length; ++X) {
          W[X] = J.charCodeAt(X);
        }
      }
    };
    var Y = Q.algorithm || "PRIMEINC";
    var I;
    if (Y === "PRIMEINC") {
      I = {
        algorithm: Y,
        state: 0,
        bits: A,
        rng: G,
        eInt: B || 65537,
        e: new B5(null),
        p: null,
        q: null,
        qBits: A >> 1,
        pBits: A - (A >> 1),
        pqState: 0,
        num: null,
        keys: null
      };
      I.e.fromInt(I.eInt);
    } else {
      throw new Error("Invalid key generation algorithm: " + Y);
    }
    return I;
  };
  I4.rsa.stepKeyPairGenerationState = function (A, B) {
    if (!("algorithm" in A)) {
      A.algorithm = "PRIMEINC";
    }
    var Q = new B5(null);
    Q.fromInt(30);
    var Z = 0;
    function G(V, K) {
      return V | K;
    }
    var Y = +new Date();
    var I;
    var W = 0;
    while (A.keys === null && (B <= 0 || W < B)) {
      if (A.state === 0) {
        var J = A.p === null ? A.pBits : A.qBits;
        var X = J - 1;
        if (A.pqState === 0) {
          A.num = new B5(J, A.rng);
          if (!A.num.testBit(X)) {
            A.num.bitwiseTo(B5.ONE.shiftLeft(X), G, A.num);
          }
          A.num.dAddOffset(31 - A.num.mod(Q).byteValue(), 0);
          Z = 0;
          ++A.pqState;
        } else if (A.pqState === 1) {
          if (A.num.bitLength() > J) {
            A.pqState = 0;
          } else if (A.num.isProbablePrime(Qz5(A.num.bitLength()))) {
            ++A.pqState;
          } else {
            A.num.dAddOffset(aH5[Z++ % 8], 0);
          }
        } else if (A.pqState === 2) {
          A.pqState = A.num.subtract(B5.ONE).gcd(A.e).compareTo(B5.ONE) === 0 ? 3 : 0;
        } else if (A.pqState === 3) {
          A.pqState = 0;
          if (A.p === null) {
            A.p = A.num;
          } else {
            A.q = A.num;
          }
          if (A.p !== null && A.q !== null) {
            ++A.state;
          }
          A.num = null;
        }
      } else if (A.state === 1) {
        if (A.p.compareTo(A.q) < 0) {
          A.num = A.p;
          A.p = A.q;
          A.q = A.num;
        }
        ++A.state;
      } else if (A.state === 2) {
        A.p1 = A.p.subtract(B5.ONE);
        A.q1 = A.q.subtract(B5.ONE);
        A.phi = A.p1.multiply(A.q1);
        ++A.state;
      } else if (A.state === 3) {
        if (A.phi.gcd(A.e).compareTo(B5.ONE) === 0) {
          ++A.state;
        } else {
          A.p = null;
          A.q = null;
          A.state = 0;
        }
      } else if (A.state === 4) {
        A.n = A.p.multiply(A.q);
        if (A.n.bitLength() === A.bits) {
          ++A.state;
        } else {
          A.q = null;
          A.state = 0;
        }
      } else if (A.state === 5) {
        var F = A.e.modInverse(A.phi);
        A.keys = {
          privateKey: I4.rsa.setPrivateKey(A.n, A.e, F, A.p, A.q, F.mod(A.p1), F.mod(A.q1), A.q.modInverse(A.p)),
          publicKey: I4.rsa.setPublicKey(A.n, A.e)
        };
      }
      I = +new Date();
      W += I - Y;
      Y = I;
    }
    return A.keys !== null;
  };
  I4.rsa.generateKeyPair = function (A, B, Q, Z) {
    if (arguments.length === 1) {
      if (typeof A === "object") {
        Q = A;
        A = undefined;
      } else if (typeof A === "function") {
        Z = A;
        A = undefined;
      }
    } else if (arguments.length === 2) {
      if (typeof A === "number") {
        if (typeof B === "function") {
          Z = B;
          B = undefined;
        } else if (typeof B !== "number") {
          Q = B;
          B = undefined;
        }
      } else {
        Q = A;
        Z = B;
        A = undefined;
        B = undefined;
      }
    } else if (arguments.length === 3) {
      if (typeof B === "number") {
        if (typeof Q === "function") {
          Z = Q;
          Q = undefined;
        }
      } else {
        Z = Q;
        Q = B;
        B = undefined;
      }
    }
    Q = Q || {};
    if (A === undefined) {
      A = Q.bits || 2048;
    }
    if (B === undefined) {
      B = Q.e || 65537;
    }
    if (!bQ.options.usePureJavaScript && !Q.prng && A >= 256 && A <= 16384 && (B === 65537 || B === 3)) {
      if (Z) {
        if ($jB("generateKeyPair")) {
          return fL0.generateKeyPair("rsa", {
            modulusLength: A,
            publicExponent: B,
            publicKeyEncoding: {
              type: "spki",
              format: "pem"
            },
            privateKeyEncoding: {
              type: "pkcs8",
              format: "pem"
            }
          }, function (W, J, X) {
            if (W) {
              return Z(W);
            }
            Z(null, {
              privateKey: I4.privateKeyFromPem(X),
              publicKey: I4.publicKeyFromPem(J)
            });
          });
        }
        if (wjB("generateKey") && wjB("exportKey")) {
          return DE.globalScope.crypto.subtle.generateKey({
            name: "RSASSA-PKCS1-v1_5",
            modulusLength: A,
            publicExponent: NjB(B),
            hash: {
              name: "SHA-256"
            }
          }, true, ["sign", "verify"]).then(function (W) {
            return DE.globalScope.crypto.subtle.exportKey("pkcs8", W.privateKey);
          }).then(undefined, function (W) {
            Z(W);
          }).then(function (W) {
            if (W) {
              var J = I4.privateKeyFromAsn1(l0.fromDer(bQ.util.createBuffer(W)));
              Z(null, {
                privateKey: J,
                publicKey: I4.setRsaPublicKey(J.n, J.e)
              });
            }
          });
        }
        if (qjB("generateKey") && qjB("exportKey")) {
          var G = DE.globalScope.msCrypto.subtle.generateKey({
            name: "RSASSA-PKCS1-v1_5",
            modulusLength: A,
            publicExponent: NjB(B),
            hash: {
              name: "SHA-256"
            }
          }, true, ["sign", "verify"]);
          G.oncomplete = function (W) {
            var J = W.target.result;
            var X = DE.globalScope.msCrypto.subtle.exportKey("pkcs8", J.privateKey);
            X.oncomplete = function (F) {
              var V = F.target.result;
              var K = I4.privateKeyFromAsn1(l0.fromDer(bQ.util.createBuffer(V)));
              Z(null, {
                privateKey: K,
                publicKey: I4.setRsaPublicKey(K.n, K.e)
              });
            };
            X.onerror = function (F) {
              Z(F);
            };
          };
          G.onerror = function (W) {
            Z(W);
          };
          return;
        }
      } else if ($jB("generateKeyPairSync")) {
        var Y = fL0.generateKeyPairSync("rsa", {
          modulusLength: A,
          publicExponent: B,
          publicKeyEncoding: {
            type: "spki",
            format: "pem"
          },
          privateKeyEncoding: {
            type: "pkcs8",
            format: "pem"
          }
        });
        return {
          privateKey: I4.privateKeyFromPem(Y.privateKey),
          publicKey: I4.publicKeyFromPem(Y.publicKey)
        };
      }
    }
    var I = I4.rsa.createKeyPairGenerationState(A, B, Q);
    if (!Z) {
      I4.rsa.stepKeyPairGenerationState(I, 0);
      return I.keys;
    }
    Bz5(I, Q, Z);
  };
  I4.setRsaPublicKey = I4.rsa.setPublicKey = function (A, B) {
    var Q = {
      n: A,
      e: B
    };
    Q.encrypt = function (Z, G, Y) {
      if (typeof G === "string") {
        G = G.toUpperCase();
      } else if (G === undefined) {
        G = "RSAES-PKCS1-V1_5";
      }
      if (G === "RSAES-PKCS1-V1_5") {
        G = {
          encode: function (W, J, X) {
            return MjB(W, J, 2).getBytes();
          }
        };
      } else if (G === "RSA-OAEP" || G === "RSAES-OAEP") {
        G = {
          encode: function (W, J) {
            return bQ.pkcs1.encode_rsa_oaep(J, W, Y);
          }
        };
      } else if (["RAW", "NONE", "NULL", null].indexOf(G) !== -1) {
        G = {
          encode: function (W) {
            return W;
          }
        };
      } else if (typeof G === "string") {
        throw new Error("Unsupported encryption scheme: \"" + G + "\".");
      }
      var I = G.encode(Z, Q, true);
      return I4.rsa.encrypt(I, Q, true);
    };
    Q.verify = function (Z, G, Y, I) {
      if (typeof Y === "string") {
        Y = Y.toUpperCase();
      } else if (Y === undefined) {
        Y = "RSASSA-PKCS1-V1_5";
      }
      if (I === undefined) {
        I = {
          _parseAllDigestBytes: true
        };
      }
      if (!("_parseAllDigestBytes" in I)) {
        I._parseAllDigestBytes = true;
      }
      if (Y === "RSASSA-PKCS1-V1_5") {
        Y = {
          verify: function (J, X) {
            X = ib1(X, Q, true);
            var F = l0.fromDer(X, {
              parseAllBytes: I._parseAllDigestBytes
            });
            var V = {};
            var K = [];
            if (!l0.validate(F, eH5, V, K)) {
              var H = new Error("ASN.1 object does not contain a valid RSASSA-PKCS1-v1_5 DigestInfo value.");
              H.errors = K;
              throw H;
            }
            var z = l0.derToOid(V.algorithmIdentifier);
            if (z !== bQ.oids.md2 && z !== bQ.oids.md5 && z !== bQ.oids.sha1 && z !== bQ.oids.sha224 && z !== bQ.oids.sha256 && z !== bQ.oids.sha384 && z !== bQ.oids.sha512 && z !== bQ.oids["sha512-224"] && z !== bQ.oids["sha512-256"]) {
              var H = new Error("Unknown RSASSA-PKCS1-v1_5 DigestAlgorithm identifier.");
              H.oid = z;
              throw H;
            }
            if (z === bQ.oids.md2 || z === bQ.oids.md5) {
              if (!("parameters" in V)) {
                throw new Error("ASN.1 object does not contain a valid RSASSA-PKCS1-v1_5 DigestInfo value. Missing algorithm identifer NULL parameters.");
              }
            }
            return J === V.digest;
          }
        };
      } else if (Y === "NONE" || Y === "NULL" || Y === null) {
        Y = {
          verify: function (J, X) {
            X = ib1(X, Q, true);
            return J === X;
          }
        };
      }
      var W = I4.rsa.decrypt(G, Q, true, false);
      return Y.verify(Z, W, Q.n.bitLength());
    };
    return Q;
  };
  I4.setRsaPrivateKey = I4.rsa.setPrivateKey = function (A, B, Q, Z, G, Y, I, W) {
    var J = {
      n: A,
      e: B,
      d: Q,
      p: Z,
      q: G,
      dP: Y,
      dQ: I,
      qInv: W
    };
    J.decrypt = function (X, F, V) {
      if (typeof F === "string") {
        F = F.toUpperCase();
      } else if (F === undefined) {
        F = "RSAES-PKCS1-V1_5";
      }
      var K = I4.rsa.decrypt(X, J, false, false);
      if (F === "RSAES-PKCS1-V1_5") {
        F = {
          decode: ib1
        };
      } else if (F === "RSA-OAEP" || F === "RSAES-OAEP") {
        F = {
          decode: function (H, z) {
            return bQ.pkcs1.decode_rsa_oaep(z, H, V);
          }
        };
      } else if (["RAW", "NONE", "NULL", null].indexOf(F) !== -1) {
        F = {
          decode: function (H) {
            return H;
          }
        };
      } else {
        throw new Error("Unsupported encryption scheme: \"" + F + "\".");
      }
      return F.decode(K, J, false);
    };
    J.sign = function (X, F) {
      var V = false;
      if (typeof F === "string") {
        F = F.toUpperCase();
      }
      if (F === undefined || F === "RSASSA-PKCS1-V1_5") {
        F = {
          encode: Az5
        };
        V = 1;
      } else if (F === "NONE" || F === "NULL" || F === null) {
        F = {
          encode: function () {
            return X;
          }
        };
        V = 1;
      }
      var K = F.encode(X, J.n.bitLength());
      return I4.rsa.encrypt(K, J, V);
    };
    return J;
  };
  I4.wrapRsaPrivateKey = function (A) {
    return l0.create(l0.Class.UNIVERSAL, l0.Type.SEQUENCE, true, [l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, l0.integerToDer(0).getBytes()), l0.create(l0.Class.UNIVERSAL, l0.Type.SEQUENCE, true, [l0.create(l0.Class.UNIVERSAL, l0.Type.OID, false, l0.oidToDer(I4.oids.rsaEncryption).getBytes()), l0.create(l0.Class.UNIVERSAL, l0.Type.NULL, false, "")]), l0.create(l0.Class.UNIVERSAL, l0.Type.OCTETSTRING, false, l0.toDer(A).getBytes())]);
  };
  I4.privateKeyFromAsn1 = function (A) {
    var B = {};
    var Q = [];
    if (l0.validate(A, sH5, B, Q)) {
      A = l0.fromDer(bQ.util.createBuffer(B.privateKey));
    }
    B = {};
    Q = [];
    if (!l0.validate(A, rH5, B, Q)) {
      var Z = new Error("Cannot read private key. ASN.1 object does not contain an RSAPrivateKey.");
      Z.errors = Q;
      throw Z;
    }
    var G;
    var Y;
    var I;
    var W;
    var J;
    var X;
    var F;
    var V;
    G = bQ.util.createBuffer(B.privateKeyModulus).toHex();
    Y = bQ.util.createBuffer(B.privateKeyPublicExponent).toHex();
    I = bQ.util.createBuffer(B.privateKeyPrivateExponent).toHex();
    W = bQ.util.createBuffer(B.privateKeyPrime1).toHex();
    J = bQ.util.createBuffer(B.privateKeyPrime2).toHex();
    X = bQ.util.createBuffer(B.privateKeyExponent1).toHex();
    F = bQ.util.createBuffer(B.privateKeyExponent2).toHex();
    V = bQ.util.createBuffer(B.privateKeyCoefficient).toHex();
    return I4.setRsaPrivateKey(new B5(G, 16), new B5(Y, 16), new B5(I, 16), new B5(W, 16), new B5(J, 16), new B5(X, 16), new B5(F, 16), new B5(V, 16));
  };
  I4.privateKeyToAsn1 = I4.privateKeyToRSAPrivateKey = function (A) {
    return l0.create(l0.Class.UNIVERSAL, l0.Type.SEQUENCE, true, [l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, l0.integerToDer(0).getBytes()), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.n)), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.e)), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.d)), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.p)), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.q)), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.dP)), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.dQ)), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.qInv))]);
  };
  I4.publicKeyFromAsn1 = function (A) {
    var B = {};
    var Q = [];
    if (l0.validate(A, tH5, B, Q)) {
      var Z = l0.derToOid(B.publicKeyOid);
      if (Z !== I4.oids.rsaEncryption) {
        var G = new Error("Cannot read public key. Unknown OID.");
        G.oid = Z;
        throw G;
      }
      A = B.rsaPublicKey;
    }
    Q = [];
    if (!l0.validate(A, oH5, B, Q)) {
      var G = new Error("Cannot read public key. ASN.1 object does not contain an RSAPublicKey.");
      G.errors = Q;
      throw G;
    }
    var Y = bQ.util.createBuffer(B.publicKeyModulus).toHex();
    var I = bQ.util.createBuffer(B.publicKeyExponent).toHex();
    return I4.setRsaPublicKey(new B5(Y, 16), new B5(I, 16));
  };
  I4.publicKeyToAsn1 = I4.publicKeyToSubjectPublicKeyInfo = function (A) {
    return l0.create(l0.Class.UNIVERSAL, l0.Type.SEQUENCE, true, [l0.create(l0.Class.UNIVERSAL, l0.Type.SEQUENCE, true, [l0.create(l0.Class.UNIVERSAL, l0.Type.OID, false, l0.oidToDer(I4.oids.rsaEncryption).getBytes()), l0.create(l0.Class.UNIVERSAL, l0.Type.NULL, false, "")]), l0.create(l0.Class.UNIVERSAL, l0.Type.BITSTRING, false, [I4.publicKeyToRSAPublicKey(A)])]);
  };
  I4.publicKeyToRSAPublicKey = function (A) {
    return l0.create(l0.Class.UNIVERSAL, l0.Type.SEQUENCE, true, [l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.n)), l0.create(l0.Class.UNIVERSAL, l0.Type.INTEGER, false, tM(A.e))]);
  };
  function MjB(A, B, Q) {
    var Z = bQ.util.createBuffer();
    var G = Math.ceil(B.n.bitLength() / 8);
    if (A.length > G - 11) {
      var Y = new Error("Message is too long for PKCS#1 v1.5 padding.");
      Y.length = A.length;
      Y.max = G - 11;
      throw Y;
    }
    Z.putByte(0);
    Z.putByte(Q);
    var I = G - 3 - A.length;
    var W;
    if (Q === 0 || Q === 1) {
      W = Q === 0 ? 0 : 255;
      for (var J = 0; J < I; ++J) {
        Z.putByte(W);
      }
    } else {
      while (I > 0) {
        var X = 0;
        var F = bQ.random.getBytes(I);
        for (var J = 0; J < I; ++J) {
          W = F.charCodeAt(J);
          if (W === 0) {
            ++X;
          } else {
            Z.putByte(W);
          }
        }
        I = X;
      }
    }
    Z.putByte(0);
    Z.putBytes(A);
    return Z;
  }
  function ib1(A, B, Q, Z) {
    var G = Math.ceil(B.n.bitLength() / 8);
    var Y = bQ.util.createBuffer(A);
    var I = Y.getByte();
    var W = Y.getByte();
    if (I !== 0 || Q && W !== 0 && W !== 1 || !Q && W != 2 || Q && W === 0 && typeof Z === "undefined") {
      throw new Error("Encryption block is invalid.");
    }
    var J = 0;
    if (W === 0) {
      J = G - 3 - Z;
      for (var X = 0; X < J; ++X) {
        if (Y.getByte() !== 0) {
          throw new Error("Encryption block is invalid.");
        }
      }
    } else if (W === 1) {
      J = 0;
      while (Y.length() > 1) {
        if (Y.getByte() !== 255) {
          --Y.read;
          break;
        }
        ++J;
      }
    } else if (W === 2) {
      J = 0;
      while (Y.length() > 1) {
        if (Y.getByte() === 0) {
          --Y.read;
          break;
        }
        ++J;
      }
    }
    var F = Y.getByte();
    if (F !== 0 || J !== G - 3 - Y.length()) {
      throw new Error("Encryption block is invalid.");
    }
    return Y.getBytes();
  }
  function Bz5(A, B, Q) {
    if (typeof B === "function") {
      Q = B;
      B = {};
    }
    B = B || {};
    var Z = {
      algorithm: {
        name: B.algorithm || "PRIMEINC",
        options: {
          workers: B.workers || 2,
          workLoad: B.workLoad || 100,
          workerScript: B.workerScript
        }
      }
    };
    if ("prng" in B) {
      Z.prng = B.prng;
    }
    G();
    function G() {
      Y(A.pBits, function (W, J) {
        if (W) {
          return Q(W);
        }
        A.p = J;
        if (A.q !== null) {
          return I(W, A.q);
        }
        Y(A.qBits, I);
      });
    }
    function Y(W, J) {
      bQ.prime.generateProbablePrime(W, Z, J);
    }
    function I(W, J) {
      if (W) {
        return Q(W);
      }
      A.q = J;
      if (A.p.compareTo(A.q) < 0) {
        var X = A.p;
        A.p = A.q;
        A.q = X;
      }
      if (A.p.subtract(B5.ONE).gcd(A.e).compareTo(B5.ONE) !== 0) {
        A.p = null;
        G();
        return;
      }
      if (A.q.subtract(B5.ONE).gcd(A.e).compareTo(B5.ONE) !== 0) {
        A.q = null;
        Y(A.qBits, I);
        return;
      }
      A.p1 = A.p.subtract(B5.ONE);
      A.q1 = A.q.subtract(B5.ONE);
      A.phi = A.p1.multiply(A.q1);
      if (A.phi.gcd(A.e).compareTo(B5.ONE) !== 0) {
        A.p = A.q = null;
        G();
        return;
      }
      A.n = A.p.multiply(A.q);
      if (A.n.bitLength() !== A.bits) {
        A.q = null;
        Y(A.qBits, I);
        return;
      }
      var F = A.e.modInverse(A.phi);
      A.keys = {
        privateKey: I4.rsa.setPrivateKey(A.n, A.e, F, A.p, A.q, F.mod(A.p1), F.mod(A.q1), A.q.modInverse(A.p)),
        publicKey: I4.rsa.setPublicKey(A.n, A.e)
      };
      Q(null, A.keys);
    }
  }
  function tM(A) {
    var B = A.toString(16);
    if (B[0] >= "8") {
      B = "00" + B;
    }
    var Q = bQ.util.hexToBytes(B);
    if (Q.length > 1 && (Q.charCodeAt(0) === 0 && (Q.charCodeAt(1) & 128) === 0 || Q.charCodeAt(0) === 255 && (Q.charCodeAt(1) & 128) === 128)) {
      return Q.substr(1);
    }
    return Q;
  }
  function Qz5(A) {
    if (A <= 100) {
      return 27;
    }
    if (A <= 150) {
      return 18;
    }
    if (A <= 200) {
      return 15;
    }
    if (A <= 250) {
      return 12;
    }
    if (A <= 300) {
      return 9;
    }
    if (A <= 350) {
      return 8;
    }
    if (A <= 400) {
      return 7;
    }
    if (A <= 500) {
      return 6;
    }
    if (A <= 600) {
      return 5;
    }
    if (A <= 800) {
      return 4;
    }
    if (A <= 1250) {
      return 3;
    }
    return 2;
  }
  function $jB(A) {
    return bQ.util.isNodejs && typeof fL0[A] === "function";
  }
  function wjB(A) {
    return typeof DE.globalScope !== "undefined" && typeof DE.globalScope.crypto === "object" && typeof DE.globalScope.crypto.subtle === "object" && typeof DE.globalScope.crypto.subtle[A] === "function";
  }
  function qjB(A) {
    return typeof DE.globalScope !== "undefined" && typeof DE.globalScope.msCrypto === "object" && typeof DE.globalScope.msCrypto.subtle === "object" && typeof DE.globalScope.msCrypto.subtle[A] === "function";
  }
  function NjB(A) {
    var B = bQ.util.hexToBytes(A.toString(16));
    var Q = new Uint8Array(B.length);
    for (var Z = 0; Z < B.length; ++Z) {
      Q[Z] = B.charCodeAt(Z);
    }
    return Q;
  }
}
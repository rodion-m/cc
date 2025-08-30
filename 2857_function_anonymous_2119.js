(NM7, AyB) => {
  var kv = _4();
  Ov();
  tL0();
  var EE = AyB.exports = kv.tls;
  EE.CipherSuites.TLS_RSA_WITH_AES_128_CBC_SHA = {
    id: [0, 47],
    name: "TLS_RSA_WITH_AES_128_CBC_SHA",
    initSecurityParameters: function (A) {
      A.bulk_cipher_algorithm = EE.BulkCipherAlgorithm.aes;
      A.cipher_type = EE.CipherType.block;
      A.enc_key_length = 16;
      A.block_length = 16;
      A.fixed_iv_length = 16;
      A.record_iv_length = 16;
      A.mac_algorithm = EE.MACAlgorithm.hmac_sha1;
      A.mac_length = 20;
      A.mac_key_length = 20;
    },
    initConnectionState: ejB
  };
  EE.CipherSuites.TLS_RSA_WITH_AES_256_CBC_SHA = {
    id: [0, 53],
    name: "TLS_RSA_WITH_AES_256_CBC_SHA",
    initSecurityParameters: function (A) {
      A.bulk_cipher_algorithm = EE.BulkCipherAlgorithm.aes;
      A.cipher_type = EE.CipherType.block;
      A.enc_key_length = 32;
      A.block_length = 16;
      A.fixed_iv_length = 16;
      A.record_iv_length = 16;
      A.mac_algorithm = EE.MACAlgorithm.hmac_sha1;
      A.mac_length = 20;
      A.mac_key_length = 20;
    },
    initConnectionState: ejB
  };
  function ejB(A, B, Q) {
    var Z = B.entity === kv.tls.ConnectionEnd.client;
    A.read.cipherState = {
      init: false,
      cipher: kv.cipher.createDecipher("AES-CBC", Z ? Q.keys.server_write_key : Q.keys.client_write_key),
      iv: Z ? Q.keys.server_write_IV : Q.keys.client_write_IV
    };
    A.write.cipherState = {
      init: false,
      cipher: kv.cipher.createCipher("AES-CBC", Z ? Q.keys.client_write_key : Q.keys.server_write_key),
      iv: Z ? Q.keys.client_write_IV : Q.keys.server_write_IV
    };
    A.read.cipherFunction = az5;
    A.write.cipherFunction = pz5;
    A.read.macLength = A.write.macLength = Q.mac_length;
    A.read.macFunction = A.write.macFunction = EE.hmac_sha1;
  }
  function pz5(A, B) {
    var Q = false;
    var Z = B.macFunction(B.macKey, B.sequenceNumber, A);
    A.fragment.putBytes(Z);
    B.updateSequenceNumber();
    var G;
    if (A.version.minor === EE.Versions.TLS_1_0.minor) {
      G = B.cipherState.init ? null : B.cipherState.iv;
    } else {
      G = kv.random.getBytesSync(16);
    }
    B.cipherState.init = true;
    var Y = B.cipherState.cipher;
    Y.start({
      iv: G
    });
    if (A.version.minor >= EE.Versions.TLS_1_1.minor) {
      Y.output.putBytes(G);
    }
    Y.update(A.fragment);
    if (Y.finish(iz5)) {
      A.fragment = Y.output;
      A.length = A.fragment.length();
      Q = true;
    }
    return Q;
  }
  function iz5(A, B, Q) {
    if (!Q) {
      var Z = A - B.length() % A;
      B.fillWithByte(Z - 1, Z);
    }
    return true;
  }
  function nz5(A, B, Q) {
    var Z = true;
    if (Q) {
      var G = B.length();
      var Y = B.last();
      for (var I = G - 1 - Y; I < G - 1; ++I) {
        Z = Z && B.at(I) == Y;
      }
      if (Z) {
        B.truncate(Y + 1);
      }
    }
    return Z;
  }
  function az5(A, B) {
    var Q = false;
    var Z;
    if (A.version.minor === EE.Versions.TLS_1_0.minor) {
      Z = B.cipherState.init ? null : B.cipherState.iv;
    } else {
      Z = A.fragment.getBytes(16);
    }
    B.cipherState.init = true;
    var G = B.cipherState.cipher;
    G.start({
      iv: Z
    });
    G.update(A.fragment);
    Q = G.finish(nz5);
    var Y = B.macLength;
    var I = kv.random.getBytesSync(Y);
    var W = G.output.length();
    if (W >= Y) {
      A.fragment = G.output.getBytes(W - Y);
      I = G.output.getBytes(Y);
    } else {
      A.fragment = G.output.getBytes();
    }
    A.fragment = kv.util.createBuffer(A.fragment);
    A.length = A.fragment.length();
    var J = B.macFunction(B.macKey, B.sequenceNumber, A);
    B.updateSequenceNumber();
    Q = sz5(B.macKey, I, J) && Q;
    return Q;
  }
  function sz5(A, B, Q) {
    var Z = kv.hmac.create();
    Z.start("SHA1", A);
    Z.update(B);
    B = Z.digest().getBytes();
    Z.start(null, null);
    Z.update(Q);
    Q = Z.digest().getBytes();
    return B === Q;
  }
}
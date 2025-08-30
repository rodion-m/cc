(jM7, jyB) => {
  var UI = _4();
  Ov();
  t11();
  fb1();
  Q01();
  b5();
  var Wf1 = jyB.exports = UI.ssh = UI.ssh || {};
  Wf1.privateKeyToPutty = function (A, B, Q) {
    Q = Q || "";
    B = B || "";
    var Z = "ssh-rsa";
    var G = B === "" ? "none" : "aes256-cbc";
    var Y = `${"PuTTY-User-Key-File-2: " + Z}\r
`;
    Y += `${"Encryption: " + G}\r
`;
    Y += `${"Comment: " + Q}\r
`;
    var I = UI.util.createBuffer();
    V01(I, Z);
    eM(I, A.e);
    eM(I, A.n);
    var W = UI.util.encode64(I.bytes(), 64);
    var J = Math.floor(W.length / 66) + 1;
    Y += `${"Public-Lines: " + J}\r
`;
    Y += W;
    var X = UI.util.createBuffer();
    eM(X, A.d);
    eM(X, A.p);
    eM(X, A.q);
    eM(X, A.qInv);
    var F;
    if (!B) {
      F = UI.util.encode64(X.bytes(), 64);
    } else {
      var V = X.length() + 16 - 1;
      V -= V % 16;
      var K = If1(X.bytes());
      K.truncate(K.length() - V + X.length());
      X.putBuffer(K);
      var H = UI.util.createBuffer();
      H.putBuffer(If1("\0\0\0\0", B));
      H.putBuffer(If1("\0\0\0", B));
      var z = UI.aes.createEncryptionCipher(H.truncate(8), "CBC");
      z.start(UI.util.createBuffer().fillWithByte(0, 16));
      z.update(X.copy());
      z.finish();
      var D = z.output;
      D.truncate(16);
      F = UI.util.encode64(D.bytes(), 64);
    }
    J = Math.floor(F.length / 66) + 1;
    Y += `\r
Private-Lines: ${J}\r
`;
    Y += F;
    var C = If1("putty-private-key-file-mac-key", B);
    var w = UI.util.createBuffer();
    V01(w, Z);
    V01(w, G);
    V01(w, Q);
    w.putInt32(I.length());
    w.putBuffer(I);
    w.putInt32(X.length());
    w.putBuffer(X);
    var L = UI.hmac.create();
    L.start("sha1", C);
    L.update(w.bytes());
    Y += `\r
Private-MAC: ${L.digest().toHex()}\r
`;
    return Y;
  };
  Wf1.publicKeyToOpenSSH = function (A, B) {
    var Q = "ssh-rsa";
    B = B || "";
    var Z = UI.util.createBuffer();
    V01(Z, Q);
    eM(Z, A.e);
    eM(Z, A.n);
    return Q + " " + UI.util.encode64(Z.bytes()) + " " + B;
  };
  Wf1.privateKeyToOpenSSH = function (A, B) {
    if (!B) {
      return UI.pki.privateKeyToPem(A);
    }
    return UI.pki.encryptRsaPrivateKey(A, B, {
      legacy: true,
      algorithm: "aes128"
    });
  };
  Wf1.getPublicKeyFingerprint = function (A, B) {
    B = B || {};
    var Q = B.md || UI.md.md5.create();
    var Z = "ssh-rsa";
    var G = UI.util.createBuffer();
    V01(G, Z);
    eM(G, A.e);
    eM(G, A.n);
    Q.start();
    Q.update(G.getBytes());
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
  function eM(A, B) {
    var Q = B.toString(16);
    if (Q[0] >= "8") {
      Q = "00" + Q;
    }
    var Z = UI.util.hexToBytes(Q);
    A.putInt32(Z.length);
    A.putBytes(Z);
  }
  function V01(A, B) {
    A.putInt32(B.length);
    A.putString(B);
  }
  function If1() {
    var A = UI.md.sha1.create();
    var B = arguments.length;
    for (var Q = 0; Q < B; ++Q) {
      A.update(arguments[Q]);
    }
    return A.digest();
  }
}
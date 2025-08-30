(qM7, tjB) => {
  var gA = _4();
  aw();
  t11();
  fb1();
  Vd();
  iL0();
  HE();
  Q01();
  b5();
  function Af1(A, B, Q, Z) {
    var G = gA.util.createBuffer();
    var Y = A.length >> 1;
    var I = Y + (A.length & 1);
    var W = A.substr(0, I);
    var J = A.substr(Y, I);
    var X = gA.util.createBuffer();
    var F = gA.hmac.create();
    Q = B + Q;
    var V = Math.ceil(Z / 16);
    var K = Math.ceil(Z / 20);
    F.start("MD5", W);
    var H = gA.util.createBuffer();
    X.putBytes(Q);
    for (var z = 0; z < V; ++z) {
      F.start(null, null);
      F.update(X.getBytes());
      X.putBuffer(F.digest());
      F.start(null, null);
      F.update(X.bytes() + Q);
      H.putBuffer(F.digest());
    }
    F.start("SHA1", J);
    var D = gA.util.createBuffer();
    X.clear();
    X.putBytes(Q);
    for (var z = 0; z < K; ++z) {
      F.start(null, null);
      F.update(X.getBytes());
      X.putBuffer(F.digest());
      F.start(null, null);
      F.update(X.bytes() + Q);
      D.putBuffer(F.digest());
    }
    G.putBytes(gA.util.xorBytes(H.getBytes(), D.getBytes(), Z));
    return G;
  }
  function Oz5(A, B, Q) {
    var Z = gA.hmac.create();
    Z.start("SHA1", A);
    var G = gA.util.createBuffer();
    G.putInt32(B[0]);
    G.putInt32(B[1]);
    G.putByte(Q.type);
    G.putByte(Q.version.major);
    G.putByte(Q.version.minor);
    G.putInt16(Q.length);
    G.putBytes(Q.fragment.bytes());
    Z.update(G.getBytes());
    return Z.digest().getBytes();
  }
  function Rz5(A, B, Q) {
    var Z = false;
    try {
      var G = A.deflate(B.fragment.getBytes());
      B.fragment = gA.util.createBuffer(G);
      B.length = G.length;
      Z = true;
    } catch (Y) {}
    return Z;
  }
  function Tz5(A, B, Q) {
    var Z = false;
    try {
      var G = A.inflate(B.fragment.getBytes());
      B.fragment = gA.util.createBuffer(G);
      B.length = G.length;
      Z = true;
    } catch (Y) {}
    return Z;
  }
  function ID(A, B) {
    var Q = 0;
    switch (B) {
      case 1:
        Q = A.getByte();
        break;
      case 2:
        Q = A.getInt16();
        break;
      case 3:
        Q = A.getInt24();
        break;
      case 4:
        Q = A.getInt32();
        break;
    }
    return gA.util.createBuffer(A.getBytes(Q));
  }
  function UE(A, B, Q) {
    A.putInt(Q.length(), B << 3);
    A.putBuffer(Q);
  }
  var S1 = {
    Versions: {
      TLS_1_0: {
        major: 3,
        minor: 1
      },
      TLS_1_1: {
        major: 3,
        minor: 2
      },
      TLS_1_2: {
        major: 3,
        minor: 3
      }
    }
  };
  S1.SupportedVersions = [S1.Versions.TLS_1_1, S1.Versions.TLS_1_0];
  S1.Version = S1.SupportedVersions[0];
  S1.MaxFragment = 15360;
  S1.ConnectionEnd = {
    server: 0,
    client: 1
  };
  S1.PRFAlgorithm = {
    tls_prf_sha256: 0
  };
  S1.BulkCipherAlgorithm = {
    none: null,
    rc4: 0,
    des3: 1,
    aes: 2
  };
  S1.CipherType = {
    stream: 0,
    block: 1,
    aead: 2
  };
  S1.MACAlgorithm = {
    none: null,
    hmac_md5: 0,
    hmac_sha1: 1,
    hmac_sha256: 2,
    hmac_sha384: 3,
    hmac_sha512: 4
  };
  S1.CompressionMethod = {
    none: 0,
    deflate: 1
  };
  S1.ContentType = {
    change_cipher_spec: 20,
    alert: 21,
    handshake: 22,
    application_data: 23,
    heartbeat: 24
  };
  S1.HandshakeType = {
    hello_request: 0,
    client_hello: 1,
    server_hello: 2,
    certificate: 11,
    server_key_exchange: 12,
    certificate_request: 13,
    server_hello_done: 14,
    certificate_verify: 15,
    client_key_exchange: 16,
    finished: 20
  };
  S1.Alert = {};
  S1.Alert.Level = {
    warning: 1,
    fatal: 2
  };
  S1.Alert.Description = {
    close_notify: 0,
    unexpected_message: 10,
    bad_record_mac: 20,
    decryption_failed: 21,
    record_overflow: 22,
    decompression_failure: 30,
    handshake_failure: 40,
    bad_certificate: 42,
    unsupported_certificate: 43,
    certificate_revoked: 44,
    certificate_expired: 45,
    certificate_unknown: 46,
    illegal_parameter: 47,
    unknown_ca: 48,
    access_denied: 49,
    decode_error: 50,
    decrypt_error: 51,
    export_restriction: 60,
    protocol_version: 70,
    insufficient_security: 71,
    internal_error: 80,
    user_canceled: 90,
    no_renegotiation: 100
  };
  S1.HeartbeatMessageType = {
    heartbeat_request: 1,
    heartbeat_response: 2
  };
  S1.CipherSuites = {};
  S1.getCipherSuite = function (A) {
    var B = null;
    for (var Q in S1.CipherSuites) {
      var Z = S1.CipherSuites[Q];
      if (Z.id[0] === A.charCodeAt(0) && Z.id[1] === A.charCodeAt(1)) {
        B = Z;
        break;
      }
    }
    return B;
  };
  S1.handleUnexpected = function (A, B) {
    var Q = !A.open && A.entity === S1.ConnectionEnd.client;
    if (!Q) {
      A.error(A, {
        message: "Unexpected message. Received TLS record out of order.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.unexpected_message
        }
      });
    }
  };
  S1.handleHelloRequest = function (A, B, Q) {
    if (!A.handshaking && A.handshakes > 0) {
      S1.queue(A, S1.createAlert(A, {
        level: S1.Alert.Level.warning,
        description: S1.Alert.Description.no_renegotiation
      }));
      S1.flush(A);
    }
    A.process();
  };
  S1.parseHelloMessage = function (A, B, Q) {
    var Z = null;
    var G = A.entity === S1.ConnectionEnd.client;
    if (Q < 38) {
      A.error(A, {
        message: G ? "Invalid ServerHello message. Message too short." : "Invalid ClientHello message. Message too short.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.illegal_parameter
        }
      });
    } else {
      var Y = B.fragment;
      var I = Y.length();
      Z = {
        version: {
          major: Y.getByte(),
          minor: Y.getByte()
        },
        random: gA.util.createBuffer(Y.getBytes(32)),
        session_id: ID(Y, 1),
        extensions: []
      };
      if (G) {
        Z.cipher_suite = Y.getBytes(2);
        Z.compression_method = Y.getByte();
      } else {
        Z.cipher_suites = ID(Y, 2);
        Z.compression_methods = ID(Y, 1);
      }
      I = Q - (I - Y.length());
      if (I > 0) {
        var W = ID(Y, 2);
        while (W.length() > 0) {
          Z.extensions.push({
            type: [W.getByte(), W.getByte()],
            data: ID(W, 2)
          });
        }
        if (!G) {
          for (var J = 0; J < Z.extensions.length; ++J) {
            var X = Z.extensions[J];
            if (X.type[0] === 0 && X.type[1] === 0) {
              var F = ID(X.data, 2);
              while (F.length() > 0) {
                var V = F.getByte();
                if (V !== 0) {
                  break;
                }
                A.session.extensions.server_name.serverNameList.push(ID(F, 2).getBytes());
              }
            }
          }
        }
      }
      if (A.session.version) {
        if (Z.version.major !== A.session.version.major || Z.version.minor !== A.session.version.minor) {
          return A.error(A, {
            message: "TLS version change is disallowed during renegotiation.",
            send: true,
            alert: {
              level: S1.Alert.Level.fatal,
              description: S1.Alert.Description.protocol_version
            }
          });
        }
      }
      if (G) {
        A.session.cipherSuite = S1.getCipherSuite(Z.cipher_suite);
      } else {
        var K = gA.util.createBuffer(Z.cipher_suites.bytes());
        while (K.length() > 0) {
          A.session.cipherSuite = S1.getCipherSuite(K.getBytes(2));
          if (A.session.cipherSuite !== null) {
            break;
          }
        }
      }
      if (A.session.cipherSuite === null) {
        return A.error(A, {
          message: "No cipher suites in common.",
          send: true,
          alert: {
            level: S1.Alert.Level.fatal,
            description: S1.Alert.Description.handshake_failure
          },
          cipherSuite: gA.util.bytesToHex(Z.cipher_suite)
        });
      }
      if (G) {
        A.session.compressionMethod = Z.compression_method;
      } else {
        A.session.compressionMethod = S1.CompressionMethod.none;
      }
    }
    return Z;
  };
  S1.createSecurityParameters = function (A, B) {
    var Q = A.entity === S1.ConnectionEnd.client;
    var Z = B.random.bytes();
    var G = Q ? A.session.sp.client_random : Z;
    var Y = Q ? Z : S1.createRandom().getBytes();
    A.session.sp = {
      entity: A.entity,
      prf_algorithm: S1.PRFAlgorithm.tls_prf_sha256,
      bulk_cipher_algorithm: null,
      cipher_type: null,
      enc_key_length: null,
      block_length: null,
      fixed_iv_length: null,
      record_iv_length: null,
      mac_algorithm: null,
      mac_length: null,
      mac_key_length: null,
      compression_algorithm: A.session.compressionMethod,
      pre_master_secret: null,
      master_secret: null,
      client_random: G,
      server_random: Y
    };
  };
  S1.handleServerHello = function (A, B, Q) {
    var Z = S1.parseHelloMessage(A, B, Q);
    if (A.fail) {
      return;
    }
    if (Z.version.minor <= A.version.minor) {
      A.version.minor = Z.version.minor;
    } else {
      return A.error(A, {
        message: "Incompatible TLS version.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.protocol_version
        }
      });
    }
    A.session.version = A.version;
    var G = Z.session_id.bytes();
    if (G.length > 0 && G === A.session.id) {
      A.expect = njB;
      A.session.resuming = true;
      A.session.sp.server_random = Z.random.bytes();
    } else {
      A.expect = Sz5;
      A.session.resuming = false;
      S1.createSecurityParameters(A, Z);
    }
    A.session.id = G;
    A.process();
  };
  S1.handleClientHello = function (A, B, Q) {
    var Z = S1.parseHelloMessage(A, B, Q);
    if (A.fail) {
      return;
    }
    var G = Z.session_id.bytes();
    var Y = null;
    if (A.sessionCache) {
      Y = A.sessionCache.getSession(G);
      if (Y === null) {
        G = "";
      } else if (Y.version.major !== Z.version.major || Y.version.minor > Z.version.minor) {
        Y = null;
        G = "";
      }
    }
    if (G.length === 0) {
      G = gA.random.getBytes(32);
    }
    A.session.id = G;
    A.session.clientHelloVersion = Z.version;
    A.session.sp = {};
    if (Y) {
      A.version = A.session.version = Y.version;
      A.session.sp = Y.sp;
    } else {
      var I;
      for (var W = 1; W < S1.SupportedVersions.length; ++W) {
        I = S1.SupportedVersions[W];
        if (I.minor <= Z.version.minor) {
          break;
        }
      }
      A.version = {
        major: I.major,
        minor: I.minor
      };
      A.session.version = A.version;
    }
    if (Y !== null) {
      A.expect = rL0;
      A.session.resuming = true;
      A.session.sp.client_random = Z.random.bytes();
    } else {
      A.expect = A.verifyClient !== false ? bz5 : sL0;
      A.session.resuming = false;
      S1.createSecurityParameters(A, Z);
    }
    A.open = true;
    S1.queue(A, S1.createRecord(A, {
      type: S1.ContentType.handshake,
      data: S1.createServerHello(A)
    }));
    if (A.session.resuming) {
      S1.queue(A, S1.createRecord(A, {
        type: S1.ContentType.change_cipher_spec,
        data: S1.createChangeCipherSpec()
      }));
      A.state.pending = S1.createConnectionState(A);
      A.state.current.write = A.state.pending.write;
      S1.queue(A, S1.createRecord(A, {
        type: S1.ContentType.handshake,
        data: S1.createFinished(A)
      }));
    } else {
      S1.queue(A, S1.createRecord(A, {
        type: S1.ContentType.handshake,
        data: S1.createCertificate(A)
      }));
      if (!A.fail) {
        S1.queue(A, S1.createRecord(A, {
          type: S1.ContentType.handshake,
          data: S1.createServerKeyExchange(A)
        }));
        if (A.verifyClient !== false) {
          S1.queue(A, S1.createRecord(A, {
            type: S1.ContentType.handshake,
            data: S1.createCertificateRequest(A)
          }));
        }
        S1.queue(A, S1.createRecord(A, {
          type: S1.ContentType.handshake,
          data: S1.createServerHelloDone(A)
        }));
      }
    }
    S1.flush(A);
    A.process();
  };
  S1.handleCertificate = function (A, B, Q) {
    if (Q < 3) {
      return A.error(A, {
        message: "Invalid Certificate message. Message too short.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.illegal_parameter
        }
      });
    }
    var Z = B.fragment;
    var G = {
      certificate_list: ID(Z, 3)
    };
    var Y;
    var I;
    var W = [];
    try {
      while (G.certificate_list.length() > 0) {
        Y = ID(G.certificate_list, 3);
        I = gA.asn1.fromDer(Y);
        Y = gA.pki.certificateFromAsn1(I, true);
        W.push(Y);
      }
    } catch (X) {
      return A.error(A, {
        message: "Could not parse certificate list.",
        cause: X,
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.bad_certificate
        }
      });
    }
    var J = A.entity === S1.ConnectionEnd.client;
    if ((J || A.verifyClient === true) && W.length === 0) {
      A.error(A, {
        message: J ? "No server certificate provided." : "No client certificate provided.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.illegal_parameter
        }
      });
    } else if (W.length === 0) {
      A.expect = J ? pjB : sL0;
    } else {
      if (J) {
        A.session.serverCertificate = W[0];
      } else {
        A.session.clientCertificate = W[0];
      }
      if (S1.verifyCertificateChain(A, W)) {
        A.expect = J ? pjB : sL0;
      }
    }
    A.process();
  };
  S1.handleServerKeyExchange = function (A, B, Q) {
    if (Q > 0) {
      return A.error(A, {
        message: "Invalid key parameters. Only RSA is supported.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.unsupported_certificate
        }
      });
    }
    A.expect = jz5;
    A.process();
  };
  S1.handleClientKeyExchange = function (A, B, Q) {
    if (Q < 48) {
      return A.error(A, {
        message: "Invalid key parameters. Only RSA is supported.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.unsupported_certificate
        }
      });
    }
    var Z = B.fragment;
    var G = {
      enc_pre_master_secret: ID(Z, 2).getBytes()
    };
    var Y = null;
    if (A.getPrivateKey) {
      try {
        Y = A.getPrivateKey(A, A.session.serverCertificate);
        Y = gA.pki.privateKeyFromPem(Y);
      } catch (J) {
        A.error(A, {
          message: "Could not get private key.",
          cause: J,
          send: true,
          alert: {
            level: S1.Alert.Level.fatal,
            description: S1.Alert.Description.internal_error
          }
        });
      }
    }
    if (Y === null) {
      return A.error(A, {
        message: "No private key set.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.internal_error
        }
      });
    }
    try {
      var I = A.session.sp;
      I.pre_master_secret = Y.decrypt(G.enc_pre_master_secret);
      var W = A.session.clientHelloVersion;
      if (W.major !== I.pre_master_secret.charCodeAt(0) || W.minor !== I.pre_master_secret.charCodeAt(1)) {
        throw new Error("TLS version rollback attack detected.");
      }
    } catch (J) {
      I.pre_master_secret = gA.random.getBytes(48);
    }
    A.expect = rL0;
    if (A.session.clientCertificate !== null) {
      A.expect = fz5;
    }
    A.process();
  };
  S1.handleCertificateRequest = function (A, B, Q) {
    if (Q < 3) {
      return A.error(A, {
        message: "Invalid CertificateRequest. Message too short.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.illegal_parameter
        }
      });
    }
    var Z = B.fragment;
    var G = {
      certificate_types: ID(Z, 1),
      certificate_authorities: ID(Z, 2)
    };
    A.session.certificateRequest = G;
    A.expect = yz5;
    A.process();
  };
  S1.handleCertificateVerify = function (A, B, Q) {
    if (Q < 2) {
      return A.error(A, {
        message: "Invalid CertificateVerify. Message too short.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.illegal_parameter
        }
      });
    }
    var Z = B.fragment;
    Z.read -= 4;
    var G = Z.bytes();
    Z.read += 4;
    var Y = {
      signature: ID(Z, 2).getBytes()
    };
    var I = gA.util.createBuffer();
    I.putBuffer(A.session.md5.digest());
    I.putBuffer(A.session.sha1.digest());
    I = I.getBytes();
    try {
      var W = A.session.clientCertificate;
      if (!W.publicKey.verify(I, Y.signature, "NONE")) {
        throw new Error("CertificateVerify signature does not match.");
      }
      A.session.md5.update(G);
      A.session.sha1.update(G);
    } catch (J) {
      return A.error(A, {
        message: "Bad signature in CertificateVerify.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.handshake_failure
        }
      });
    }
    A.expect = rL0;
    A.process();
  };
  S1.handleServerHelloDone = function (A, B, Q) {
    if (Q > 0) {
      return A.error(A, {
        message: "Invalid ServerHelloDone message. Invalid length.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.record_overflow
        }
      });
    }
    if (A.serverCertificate === null) {
      var Z = {
        message: "No server certificate provided. Not enough security.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.insufficient_security
        }
      };
      var G = 0;
      var Y = A.verify(A, Z.alert.description, G, []);
      if (Y !== true) {
        if (Y || Y === 0) {
          if (typeof Y === "object" && !gA.util.isArray(Y)) {
            if (Y.message) {
              Z.message = Y.message;
            }
            if (Y.alert) {
              Z.alert.description = Y.alert;
            }
          } else if (typeof Y === "number") {
            Z.alert.description = Y;
          }
        }
        return A.error(A, Z);
      }
    }
    if (A.session.certificateRequest !== null) {
      B = S1.createRecord(A, {
        type: S1.ContentType.handshake,
        data: S1.createCertificate(A)
      });
      S1.queue(A, B);
    }
    B = S1.createRecord(A, {
      type: S1.ContentType.handshake,
      data: S1.createClientKeyExchange(A)
    });
    S1.queue(A, B);
    A.expect = xz5;
    function I(W, J) {
      if (W.session.certificateRequest !== null && W.session.clientCertificate !== null) {
        S1.queue(W, S1.createRecord(W, {
          type: S1.ContentType.handshake,
          data: S1.createCertificateVerify(W, J)
        }));
      }
      S1.queue(W, S1.createRecord(W, {
        type: S1.ContentType.change_cipher_spec,
        data: S1.createChangeCipherSpec()
      }));
      W.state.pending = S1.createConnectionState(W);
      W.state.current.write = W.state.pending.write;
      S1.queue(W, S1.createRecord(W, {
        type: S1.ContentType.handshake,
        data: S1.createFinished(W)
      }));
      W.expect = njB;
      S1.flush(W);
      W.process();
    }
    if (A.session.certificateRequest === null || A.session.clientCertificate === null) {
      return I(A, null);
    }
    S1.getClientSignature(A, I);
  };
  S1.handleChangeCipherSpec = function (A, B) {
    if (B.fragment.getByte() !== 1) {
      return A.error(A, {
        message: "Invalid ChangeCipherSpec message received.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.illegal_parameter
        }
      });
    }
    var Q = A.entity === S1.ConnectionEnd.client;
    if (A.session.resuming && Q || !A.session.resuming && !Q) {
      A.state.pending = S1.createConnectionState(A);
    }
    A.state.current.read = A.state.pending.read;
    if (!A.session.resuming && Q || A.session.resuming && !Q) {
      A.state.pending = null;
    }
    A.expect = Q ? kz5 : hz5;
    A.process();
  };
  S1.handleFinished = function (A, B, Q) {
    var Z = B.fragment;
    Z.read -= 4;
    var G = Z.bytes();
    Z.read += 4;
    var Y = B.fragment.getBytes();
    Z = gA.util.createBuffer();
    Z.putBuffer(A.session.md5.digest());
    Z.putBuffer(A.session.sha1.digest());
    var I = A.entity === S1.ConnectionEnd.client;
    var W = I ? "server finished" : "client finished";
    var J = A.session.sp;
    var X = 12;
    var F = Af1;
    Z = F(J.master_secret, W, Z.getBytes(), X);
    if (Z.getBytes() !== Y) {
      return A.error(A, {
        message: "Invalid verify_data in Finished message.",
        send: true,
        alert: {
          level: S1.Alert.Level.fatal,
          description: S1.Alert.Description.decrypt_error
        }
      });
    }
    A.session.md5.update(G);
    A.session.sha1.update(G);
    if (A.session.resuming && I || !A.session.resuming && !I) {
      S1.queue(A, S1.createRecord(A, {
        type: S1.ContentType.change_cipher_spec,
        data: S1.createChangeCipherSpec()
      }));
      A.state.current.write = A.state.pending.write;
      A.state.pending = null;
      S1.queue(A, S1.createRecord(A, {
        type: S1.ContentType.handshake,
        data: S1.createFinished(A)
      }));
    }
    A.expect = I ? _z5 : gz5;
    A.handshaking = false;
    ++A.handshakes;
    A.peerCertificate = I ? A.session.serverCertificate : A.session.clientCertificate;
    S1.flush(A);
    A.isConnected = true;
    A.connected(A);
    A.process();
  };
  S1.handleAlert = function (A, B) {
    var Q = B.fragment;
    var Z = {
      level: Q.getByte(),
      description: Q.getByte()
    };
    var G;
    switch (Z.description) {
      case S1.Alert.Description.close_notify:
        G = "Connection closed.";
        break;
      case S1.Alert.Description.unexpected_message:
        G = "Unexpected message.";
        break;
      case S1.Alert.Description.bad_record_mac:
        G = "Bad record MAC.";
        break;
      case S1.Alert.Description.decryption_failed:
        G = "Decryption failed.";
        break;
      case S1.Alert.Description.record_overflow:
        G = "Record overflow.";
        break;
      case S1.Alert.Description.decompression_failure:
        G = "Decompression failed.";
        break;
      case S1.Alert.Description.handshake_failure:
        G = "Handshake failure.";
        break;
      case S1.Alert.Description.bad_certificate:
        G = "Bad certificate.";
        break;
      case S1.Alert.Description.unsupported_certificate:
        G = "Unsupported certificate.";
        break;
      case S1.Alert.Description.certificate_revoked:
        G = "Certificate revoked.";
        break;
      case S1.Alert.Description.certificate_expired:
        G = "Certificate expired.";
        break;
      case S1.Alert.Description.certificate_unknown:
        G = "Certificate unknown.";
        break;
      case S1.Alert.Description.illegal_parameter:
        G = "Illegal parameter.";
        break;
      case S1.Alert.Description.unknown_ca:
        G = "Unknown certificate authority.";
        break;
      case S1.Alert.Description.access_denied:
        G = "Access denied.";
        break;
      case S1.Alert.Description.decode_error:
        G = "Decode error.";
        break;
      case S1.Alert.Description.decrypt_error:
        G = "Decrypt error.";
        break;
      case S1.Alert.Description.export_restriction:
        G = "Export restriction.";
        break;
      case S1.Alert.Description.protocol_version:
        G = "Unsupported protocol version.";
        break;
      case S1.Alert.Description.insufficient_security:
        G = "Insufficient security.";
        break;
      case S1.Alert.Description.internal_error:
        G = "Internal error.";
        break;
      case S1.Alert.Description.user_canceled:
        G = "User canceled.";
        break;
      case S1.Alert.Description.no_renegotiation:
        G = "Renegotiation not supported.";
        break;
      default:
        G = "Unknown error.";
        break;
    }
    if (Z.description === S1.Alert.Description.close_notify) {
      return A.close();
    }
    A.error(A, {
      message: G,
      send: false,
      origin: A.entity === S1.ConnectionEnd.client ? "server" : "client",
      alert: Z
    });
    A.process();
  };
  S1.handleHandshake = function (A, B) {
    var Q = B.fragment;
    var Z = Q.getByte();
    var G = Q.getInt24();
    if (G > Q.length()) {
      A.fragmented = B;
      B.fragment = gA.util.createBuffer();
      Q.read -= 4;
      return A.process();
    }
    A.fragmented = null;
    Q.read -= 4;
    var Y = Q.bytes(G + 4);
    Q.read += 4;
    if (Z in eb1[A.entity][A.expect]) {
      if (A.entity === S1.ConnectionEnd.server && !A.open && !A.fail) {
        A.handshaking = true;
        A.session = {
          version: null,
          extensions: {
            server_name: {
              serverNameList: []
            }
          },
          cipherSuite: null,
          compressionMethod: null,
          serverCertificate: null,
          clientCertificate: null,
          md5: gA.md.md5.create(),
          sha1: gA.md.sha1.create()
        };
      }
      if (Z !== S1.HandshakeType.hello_request && Z !== S1.HandshakeType.certificate_verify && Z !== S1.HandshakeType.finished) {
        A.session.md5.update(Y);
        A.session.sha1.update(Y);
      }
      eb1[A.entity][A.expect][Z](A, B, G);
    } else {
      S1.handleUnexpected(A, B);
    }
  };
  S1.handleApplicationData = function (A, B) {
    A.data.putBuffer(B.fragment);
    A.dataReady(A);
    A.process();
  };
  S1.handleHeartbeat = function (A, B) {
    var Q = B.fragment;
    var Z = Q.getByte();
    var G = Q.getInt16();
    var Y = Q.getBytes(G);
    if (Z === S1.HeartbeatMessageType.heartbeat_request) {
      if (A.handshaking || G > Y.length) {
        return A.process();
      }
      S1.queue(A, S1.createRecord(A, {
        type: S1.ContentType.heartbeat,
        data: S1.createHeartbeat(S1.HeartbeatMessageType.heartbeat_response, Y)
      }));
      S1.flush(A);
    } else if (Z === S1.HeartbeatMessageType.heartbeat_response) {
      if (Y !== A.expectedHeartbeatPayload) {
        return A.process();
      }
      if (A.heartbeatReceived) {
        A.heartbeatReceived(A, gA.util.createBuffer(Y));
      }
    }
    A.process();
  };
  var Pz5 = 0;
  var Sz5 = 1;
  var pjB = 2;
  var jz5 = 3;
  var yz5 = 4;
  var njB = 5;
  var kz5 = 6;
  var _z5 = 7;
  var xz5 = 8;
  var vz5 = 0;
  var bz5 = 1;
  var sL0 = 2;
  var fz5 = 3;
  var rL0 = 4;
  var hz5 = 5;
  var gz5 = 6;
  var O1 = S1.handleUnexpected;
  var ajB = S1.handleChangeCipherSpec;
  var JX = S1.handleAlert;
  var yV = S1.handleHandshake;
  var sjB = S1.handleApplicationData;
  var XX = S1.handleHeartbeat;
  var oL0 = [];
  oL0[S1.ConnectionEnd.client] = [[O1, JX, yV, O1, XX], [O1, JX, yV, O1, XX], [O1, JX, yV, O1, XX], [O1, JX, yV, O1, XX], [O1, JX, yV, O1, XX], [ajB, JX, O1, O1, XX], [O1, JX, yV, O1, XX], [O1, JX, yV, sjB, XX], [O1, JX, yV, O1, XX]];
  oL0[S1.ConnectionEnd.server] = [[O1, JX, yV, O1, XX], [O1, JX, yV, O1, XX], [O1, JX, yV, O1, XX], [O1, JX, yV, O1, XX], [ajB, JX, O1, O1, XX], [O1, JX, yV, O1, XX], [O1, JX, yV, sjB, XX], [O1, JX, yV, O1, XX]];
  var {
    handleHelloRequest: yv,
    handleServerHello: uz5,
    handleCertificate: rjB,
    handleServerKeyExchange: ijB,
    handleCertificateRequest: nL0,
    handleServerHelloDone: tb1,
    handleFinished: ojB
  } = S1;
  var eb1 = [];
  eb1[S1.ConnectionEnd.client] = [[O1, O1, uz5, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1], [yv, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, rjB, ijB, nL0, tb1, O1, O1, O1, O1, O1, O1], [yv, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, ijB, nL0, tb1, O1, O1, O1, O1, O1, O1], [yv, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, nL0, tb1, O1, O1, O1, O1, O1, O1], [yv, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, tb1, O1, O1, O1, O1, O1, O1], [yv, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1], [yv, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, ojB], [yv, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1], [yv, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1]];
  var {
    handleClientHello: mz5,
    handleClientKeyExchange: dz5,
    handleCertificateVerify: cz5
  } = S1;
  eb1[S1.ConnectionEnd.server] = [[O1, mz5, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1], [O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, rjB, O1, O1, O1, O1, O1, O1, O1, O1, O1], [O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, dz5, O1, O1, O1, O1], [O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, cz5, O1, O1, O1, O1, O1], [O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1], [O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, ojB], [O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1], [O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1, O1]];
  S1.generateKeys = function (A, B) {
    var Q = Af1;
    var Z = B.client_random + B.server_random;
    if (!A.session.resuming) {
      B.master_secret = Q(B.pre_master_secret, "master secret", Z, 48).bytes();
      B.pre_master_secret = null;
    }
    Z = B.server_random + B.client_random;
    var G = B.mac_key_length * 2 + B.enc_key_length * 2;
    var Y = A.version.major === S1.Versions.TLS_1_0.major && A.version.minor === S1.Versions.TLS_1_0.minor;
    if (Y) {
      G += B.fixed_iv_length * 2;
    }
    var I = Q(B.master_secret, "key expansion", Z, G);
    var W = {
      client_write_MAC_key: I.getBytes(B.mac_key_length),
      server_write_MAC_key: I.getBytes(B.mac_key_length),
      client_write_key: I.getBytes(B.enc_key_length),
      server_write_key: I.getBytes(B.enc_key_length)
    };
    if (Y) {
      W.client_write_IV = I.getBytes(B.fixed_iv_length);
      W.server_write_IV = I.getBytes(B.fixed_iv_length);
    }
    return W;
  };
  S1.createConnectionState = function (A) {
    var B = A.entity === S1.ConnectionEnd.client;
    function Q() {
      var Y = {
        sequenceNumber: [0, 0],
        macKey: null,
        macLength: 0,
        macFunction: null,
        cipherState: null,
        cipherFunction: function (I) {
          return true;
        },
        compressionState: null,
        compressFunction: function (I) {
          return true;
        },
        updateSequenceNumber: function () {
          if (Y.sequenceNumber[1] === 4294967295) {
            Y.sequenceNumber[1] = 0;
            ++Y.sequenceNumber[0];
          } else {
            ++Y.sequenceNumber[1];
          }
        }
      };
      return Y;
    }
    var Z = {
      read: Q(),
      write: Q()
    };
    Z.read.update = function (Y, I) {
      if (!Z.read.cipherFunction(I, Z.read)) {
        Y.error(Y, {
          message: "Could not decrypt record or bad MAC.",
          send: true,
          alert: {
            level: S1.Alert.Level.fatal,
            description: S1.Alert.Description.bad_record_mac
          }
        });
      } else if (!Z.read.compressFunction(Y, I, Z.read)) {
        Y.error(Y, {
          message: "Could not decompress record.",
          send: true,
          alert: {
            level: S1.Alert.Level.fatal,
            description: S1.Alert.Description.decompression_failure
          }
        });
      }
      return !Y.fail;
    };
    Z.write.update = function (Y, I) {
      if (!Z.write.compressFunction(Y, I, Z.write)) {
        Y.error(Y, {
          message: "Could not compress record.",
          send: false,
          alert: {
            level: S1.Alert.Level.fatal,
            description: S1.Alert.Description.internal_error
          }
        });
      } else if (!Z.write.cipherFunction(I, Z.write)) {
        Y.error(Y, {
          message: "Could not encrypt record.",
          send: false,
          alert: {
            level: S1.Alert.Level.fatal,
            description: S1.Alert.Description.internal_error
          }
        });
      }
      return !Y.fail;
    };
    if (A.session) {
      var G = A.session.sp;
      A.session.cipherSuite.initSecurityParameters(G);
      G.keys = S1.generateKeys(A, G);
      Z.read.macKey = B ? G.keys.server_write_MAC_key : G.keys.client_write_MAC_key;
      Z.write.macKey = B ? G.keys.client_write_MAC_key : G.keys.server_write_MAC_key;
      A.session.cipherSuite.initConnectionState(Z, A, G);
      switch (G.compression_algorithm) {
        case S1.CompressionMethod.none:
          break;
        case S1.CompressionMethod.deflate:
          Z.read.compressFunction = Tz5;
          Z.write.compressFunction = Rz5;
          break;
        default:
          throw new Error("Unsupported compression algorithm.");
      }
    }
    return Z;
  };
  S1.createRandom = function () {
    var A = new Date();
    var B = +A + A.getTimezoneOffset() * 60000;
    var Q = gA.util.createBuffer();
    Q.putInt32(B);
    Q.putBytes(gA.random.getBytes(28));
    return Q;
  };
  S1.createRecord = function (A, B) {
    if (!B.data) {
      return null;
    }
    var Q = {
      type: B.type,
      version: {
        major: A.version.major,
        minor: A.version.minor
      },
      length: B.data.length(),
      fragment: B.data
    };
    return Q;
  };
  S1.createAlert = function (A, B) {
    var Q = gA.util.createBuffer();
    Q.putByte(B.level);
    Q.putByte(B.description);
    return S1.createRecord(A, {
      type: S1.ContentType.alert,
      data: Q
    });
  };
  S1.createClientHello = function (A) {
    A.session.clientHelloVersion = {
      major: A.version.major,
      minor: A.version.minor
    };
    var B = gA.util.createBuffer();
    for (var Q = 0; Q < A.cipherSuites.length; ++Q) {
      var Z = A.cipherSuites[Q];
      B.putByte(Z.id[0]);
      B.putByte(Z.id[1]);
    }
    var G = B.length();
    var Y = gA.util.createBuffer();
    Y.putByte(S1.CompressionMethod.none);
    var I = Y.length();
    var W = gA.util.createBuffer();
    if (A.virtualHost) {
      var J = gA.util.createBuffer();
      J.putByte(0);
      J.putByte(0);
      var X = gA.util.createBuffer();
      X.putByte(0);
      UE(X, 2, gA.util.createBuffer(A.virtualHost));
      var F = gA.util.createBuffer();
      UE(F, 2, X);
      UE(J, 2, F);
      W.putBuffer(J);
    }
    var V = W.length();
    if (V > 0) {
      V += 2;
    }
    var K = A.session.id;
    var H = K.length + 1 + 2 + 4 + 28 + 2 + G + 1 + I + V;
    var z = gA.util.createBuffer();
    z.putByte(S1.HandshakeType.client_hello);
    z.putInt24(H);
    z.putByte(A.version.major);
    z.putByte(A.version.minor);
    z.putBytes(A.session.sp.client_random);
    UE(z, 1, gA.util.createBuffer(K));
    UE(z, 2, B);
    UE(z, 1, Y);
    if (V > 0) {
      UE(z, 2, W);
    }
    return z;
  };
  S1.createServerHello = function (A) {
    var B = A.session.id;
    var Q = B.length + 1 + 2 + 4 + 28 + 2 + 1;
    var Z = gA.util.createBuffer();
    Z.putByte(S1.HandshakeType.server_hello);
    Z.putInt24(Q);
    Z.putByte(A.version.major);
    Z.putByte(A.version.minor);
    Z.putBytes(A.session.sp.server_random);
    UE(Z, 1, gA.util.createBuffer(B));
    Z.putByte(A.session.cipherSuite.id[0]);
    Z.putByte(A.session.cipherSuite.id[1]);
    Z.putByte(A.session.compressionMethod);
    return Z;
  };
  S1.createCertificate = function (A) {
    var B = A.entity === S1.ConnectionEnd.client;
    var Q = null;
    if (A.getCertificate) {
      var Z;
      if (B) {
        Z = A.session.certificateRequest;
      } else {
        Z = A.session.extensions.server_name.serverNameList;
      }
      Q = A.getCertificate(A, Z);
    }
    var G = gA.util.createBuffer();
    if (Q !== null) {
      try {
        if (!gA.util.isArray(Q)) {
          Q = [Q];
        }
        var Y = null;
        for (var I = 0; I < Q.length; ++I) {
          var W = gA.pem.decode(Q[I])[0];
          if (W.type !== "CERTIFICATE" && W.type !== "X509 CERTIFICATE" && W.type !== "TRUSTED CERTIFICATE") {
            var J = new Error("Could not convert certificate from PEM; PEM header type is not \"CERTIFICATE\", \"X509 CERTIFICATE\", or \"TRUSTED CERTIFICATE\".");
            J.headerType = W.type;
            throw J;
          }
          if (W.procType && W.procType.type === "ENCRYPTED") {
            throw new Error("Could not convert certificate from PEM; PEM is encrypted.");
          }
          var X = gA.util.createBuffer(W.body);
          if (Y === null) {
            Y = gA.asn1.fromDer(X.bytes(), false);
          }
          var F = gA.util.createBuffer();
          UE(F, 3, X);
          G.putBuffer(F);
        }
        Q = gA.pki.certificateFromAsn1(Y);
        if (B) {
          A.session.clientCertificate = Q;
        } else {
          A.session.serverCertificate = Q;
        }
      } catch (H) {
        return A.error(A, {
          message: "Could not send certificate list.",
          cause: H,
          send: true,
          alert: {
            level: S1.Alert.Level.fatal,
            description: S1.Alert.Description.bad_certificate
          }
        });
      }
    }
    var V = 3 + G.length();
    var K = gA.util.createBuffer();
    K.putByte(S1.HandshakeType.certificate);
    K.putInt24(V);
    UE(K, 3, G);
    return K;
  };
  S1.createClientKeyExchange = function (A) {
    var B = gA.util.createBuffer();
    B.putByte(A.session.clientHelloVersion.major);
    B.putByte(A.session.clientHelloVersion.minor);
    B.putBytes(gA.random.getBytes(46));
    var Q = A.session.sp;
    Q.pre_master_secret = B.getBytes();
    var Z = A.session.serverCertificate.publicKey;
    B = Z.encrypt(Q.pre_master_secret);
    var G = B.length + 2;
    var Y = gA.util.createBuffer();
    Y.putByte(S1.HandshakeType.client_key_exchange);
    Y.putInt24(G);
    Y.putInt16(B.length);
    Y.putBytes(B);
    return Y;
  };
  S1.createServerKeyExchange = function (A) {
    var B = 0;
    var Q = gA.util.createBuffer();
    if (B > 0) {
      Q.putByte(S1.HandshakeType.server_key_exchange);
      Q.putInt24(B);
    }
    return Q;
  };
  S1.getClientSignature = function (A, B) {
    var Q = gA.util.createBuffer();
    Q.putBuffer(A.session.md5.digest());
    Q.putBuffer(A.session.sha1.digest());
    Q = Q.getBytes();
    A.getSignature = A.getSignature || function (Z, G, Y) {
      var I = null;
      if (Z.getPrivateKey) {
        try {
          I = Z.getPrivateKey(Z, Z.session.clientCertificate);
          I = gA.pki.privateKeyFromPem(I);
        } catch (W) {
          Z.error(Z, {
            message: "Could not get private key.",
            cause: W,
            send: true,
            alert: {
              level: S1.Alert.Level.fatal,
              description: S1.Alert.Description.internal_error
            }
          });
        }
      }
      if (I === null) {
        Z.error(Z, {
          message: "No private key set.",
          send: true,
          alert: {
            level: S1.Alert.Level.fatal,
            description: S1.Alert.Description.internal_error
          }
        });
      } else {
        G = I.sign(G, null);
      }
      Y(Z, G);
    };
    A.getSignature(A, Q, B);
  };
  S1.createCertificateVerify = function (A, B) {
    var Q = B.length + 2;
    var Z = gA.util.createBuffer();
    Z.putByte(S1.HandshakeType.certificate_verify);
    Z.putInt24(Q);
    Z.putInt16(B.length);
    Z.putBytes(B);
    return Z;
  };
  S1.createCertificateRequest = function (A) {
    var B = gA.util.createBuffer();
    B.putByte(1);
    var Q = gA.util.createBuffer();
    for (var Z in A.caStore.certs) {
      var G = A.caStore.certs[Z];
      var Y = gA.pki.distinguishedNameToAsn1(G.subject);
      var I = gA.asn1.toDer(Y);
      Q.putInt16(I.length());
      Q.putBuffer(I);
    }
    var W = 1 + B.length() + 2 + Q.length();
    var J = gA.util.createBuffer();
    J.putByte(S1.HandshakeType.certificate_request);
    J.putInt24(W);
    UE(J, 1, B);
    UE(J, 2, Q);
    return J;
  };
  S1.createServerHelloDone = function (A) {
    var B = gA.util.createBuffer();
    B.putByte(S1.HandshakeType.server_hello_done);
    B.putInt24(0);
    return B;
  };
  S1.createChangeCipherSpec = function () {
    var A = gA.util.createBuffer();
    A.putByte(1);
    return A;
  };
  S1.createFinished = function (A) {
    var B = gA.util.createBuffer();
    B.putBuffer(A.session.md5.digest());
    B.putBuffer(A.session.sha1.digest());
    var Q = A.entity === S1.ConnectionEnd.client;
    var Z = A.session.sp;
    var G = 12;
    var Y = Af1;
    var I = Q ? "client finished" : "server finished";
    B = Y(Z.master_secret, I, B.getBytes(), G);
    var W = gA.util.createBuffer();
    W.putByte(S1.HandshakeType.finished);
    W.putInt24(B.length());
    W.putBuffer(B);
    return W;
  };
  S1.createHeartbeat = function (A, B, Q) {
    if (typeof Q === "undefined") {
      Q = B.length;
    }
    var Z = gA.util.createBuffer();
    Z.putByte(A);
    Z.putInt16(Q);
    Z.putBytes(B);
    var G = Z.length();
    var Y = Math.max(16, G - Q - 3);
    Z.putBytes(gA.random.getBytes(Y));
    return Z;
  };
  S1.queue = function (A, B) {
    if (!B) {
      return;
    }
    if (B.fragment.length() === 0) {
      if (B.type === S1.ContentType.handshake || B.type === S1.ContentType.alert || B.type === S1.ContentType.change_cipher_spec) {
        return;
      }
    }
    if (B.type === S1.ContentType.handshake) {
      var Q = B.fragment.bytes();
      A.session.md5.update(Q);
      A.session.sha1.update(Q);
      Q = null;
    }
    var Z;
    if (B.fragment.length() <= S1.MaxFragment) {
      Z = [B];
    } else {
      Z = [];
      var G = B.fragment.bytes();
      while (G.length > S1.MaxFragment) {
        Z.push(S1.createRecord(A, {
          type: B.type,
          data: gA.util.createBuffer(G.slice(0, S1.MaxFragment))
        }));
        G = G.slice(S1.MaxFragment);
      }
      if (G.length > 0) {
        Z.push(S1.createRecord(A, {
          type: B.type,
          data: gA.util.createBuffer(G)
        }));
      }
    }
    for (var Y = 0; Y < Z.length && !A.fail; ++Y) {
      var I = Z[Y];
      var W = A.state.current.write;
      if (W.update(A, I)) {
        A.records.push(I);
      }
    }
  };
  S1.flush = function (A) {
    for (var B = 0; B < A.records.length; ++B) {
      var Q = A.records[B];
      A.tlsData.putByte(Q.type);
      A.tlsData.putByte(Q.version.major);
      A.tlsData.putByte(Q.version.minor);
      A.tlsData.putInt16(Q.fragment.length());
      A.tlsData.putBuffer(A.records[B].fragment);
    }
    A.records = [];
    return A.tlsDataReady(A);
  };
  function aL0(A) {
    switch (A) {
      case true:
        return true;
      case gA.pki.certificateError.bad_certificate:
        return S1.Alert.Description.bad_certificate;
      case gA.pki.certificateError.unsupported_certificate:
        return S1.Alert.Description.unsupported_certificate;
      case gA.pki.certificateError.certificate_revoked:
        return S1.Alert.Description.certificate_revoked;
      case gA.pki.certificateError.certificate_expired:
        return S1.Alert.Description.certificate_expired;
      case gA.pki.certificateError.certificate_unknown:
        return S1.Alert.Description.certificate_unknown;
      case gA.pki.certificateError.unknown_ca:
        return S1.Alert.Description.unknown_ca;
      default:
        return S1.Alert.Description.bad_certificate;
    }
  }
  function lz5(A) {
    switch (A) {
      case true:
        return true;
      case S1.Alert.Description.bad_certificate:
        return gA.pki.certificateError.bad_certificate;
      case S1.Alert.Description.unsupported_certificate:
        return gA.pki.certificateError.unsupported_certificate;
      case S1.Alert.Description.certificate_revoked:
        return gA.pki.certificateError.certificate_revoked;
      case S1.Alert.Description.certificate_expired:
        return gA.pki.certificateError.certificate_expired;
      case S1.Alert.Description.certificate_unknown:
        return gA.pki.certificateError.certificate_unknown;
      case S1.Alert.Description.unknown_ca:
        return gA.pki.certificateError.unknown_ca;
      default:
        return gA.pki.certificateError.bad_certificate;
    }
  }
  S1.verifyCertificateChain = function (A, B) {
    try {
      var Q = {};
      for (var Z in A.verifyOptions) {
        Q[Z] = A.verifyOptions[Z];
      }
      Q.verify = function (Y, I, W) {
        var J = aL0(Y);
        var X = A.verify(A, Y, I, W);
        if (X !== true) {
          if (typeof X === "object" && !gA.util.isArray(X)) {
            var F = new Error("The application rejected the certificate.");
            F.send = true;
            F.alert = {
              level: S1.Alert.Level.fatal,
              description: S1.Alert.Description.bad_certificate
            };
            if (X.message) {
              F.message = X.message;
            }
            if (X.alert) {
              F.alert.description = X.alert;
            }
            throw F;
          }
          if (X !== Y) {
            X = lz5(X);
          }
        }
        return X;
      };
      gA.pki.verifyCertificateChain(A.caStore, B, Q);
    } catch (Y) {
      var G = Y;
      if (typeof G !== "object" || gA.util.isArray(G)) {
        G = {
          send: true,
          alert: {
            level: S1.Alert.Level.fatal,
            description: aL0(Y)
          }
        };
      }
      if (!("send" in G)) {
        G.send = true;
      }
      if (!("alert" in G)) {
        G.alert = {
          level: S1.Alert.Level.fatal,
          description: aL0(G.error)
        };
      }
      A.error(A, G);
    }
    return !A.fail;
  };
  S1.createSessionCache = function (A, B) {
    var Q = null;
    if (A && A.getSession && A.setSession && A.order) {
      Q = A;
    } else {
      Q = {};
      Q.cache = A || {};
      Q.capacity = Math.max(B || 100, 1);
      Q.order = [];
      for (var Z in A) {
        if (Q.order.length <= B) {
          Q.order.push(Z);
        } else {
          delete A[Z];
        }
      }
      Q.getSession = function (G) {
        var Y = null;
        var I = null;
        if (G) {
          I = gA.util.bytesToHex(G);
        } else if (Q.order.length > 0) {
          I = Q.order[0];
        }
        if (I !== null && I in Q.cache) {
          Y = Q.cache[I];
          delete Q.cache[I];
          for (var W in Q.order) {
            if (Q.order[W] === I) {
              Q.order.splice(W, 1);
              break;
            }
          }
        }
        return Y;
      };
      Q.setSession = function (G, Y) {
        if (Q.order.length === Q.capacity) {
          var I = Q.order.shift();
          delete Q.cache[I];
        }
        var I = gA.util.bytesToHex(G);
        Q.order.push(I);
        Q.cache[I] = Y;
      };
    }
    return Q;
  };
  S1.createConnection = function (A) {
    var B = null;
    if (A.caStore) {
      if (gA.util.isArray(A.caStore)) {
        B = gA.pki.createCaStore(A.caStore);
      } else {
        B = A.caStore;
      }
    } else {
      B = gA.pki.createCaStore();
    }
    var Q = A.cipherSuites || null;
    if (Q === null) {
      Q = [];
      for (var Z in S1.CipherSuites) {
        Q.push(S1.CipherSuites[Z]);
      }
    }
    var G = A.server ? S1.ConnectionEnd.server : S1.ConnectionEnd.client;
    var Y = A.sessionCache ? S1.createSessionCache(A.sessionCache) : null;
    var I = {
      version: {
        major: S1.Version.major,
        minor: S1.Version.minor
      },
      entity: G,
      sessionId: A.sessionId,
      caStore: B,
      sessionCache: Y,
      cipherSuites: Q,
      connected: A.connected,
      virtualHost: A.virtualHost || null,
      verifyClient: A.verifyClient || false,
      verify: A.verify || function (F, V, K, H) {
        return V;
      },
      verifyOptions: A.verifyOptions || {},
      getCertificate: A.getCertificate || null,
      getPrivateKey: A.getPrivateKey || null,
      getSignature: A.getSignature || null,
      input: gA.util.createBuffer(),
      tlsData: gA.util.createBuffer(),
      data: gA.util.createBuffer(),
      tlsDataReady: A.tlsDataReady,
      dataReady: A.dataReady,
      heartbeatReceived: A.heartbeatReceived,
      closed: A.closed,
      error: function (F, V) {
        V.origin = V.origin || (F.entity === S1.ConnectionEnd.client ? "client" : "server");
        if (V.send) {
          S1.queue(F, S1.createAlert(F, V.alert));
          S1.flush(F);
        }
        var K = V.fatal !== false;
        if (K) {
          F.fail = true;
        }
        A.error(F, V);
        if (K) {
          F.close(false);
        }
      },
      deflate: A.deflate || null,
      inflate: A.inflate || null
    };
    I.reset = function (F) {
      I.version = {
        major: S1.Version.major,
        minor: S1.Version.minor
      };
      I.record = null;
      I.session = null;
      I.peerCertificate = null;
      I.state = {
        pending: null,
        current: null
      };
      I.expect = I.entity === S1.ConnectionEnd.client ? Pz5 : vz5;
      I.fragmented = null;
      I.records = [];
      I.open = false;
      I.handshakes = 0;
      I.handshaking = false;
      I.isConnected = false;
      I.fail = !F && typeof F !== "undefined";
      I.input.clear();
      I.tlsData.clear();
      I.data.clear();
      I.state.current = S1.createConnectionState(I);
    };
    I.reset();
    function W(F, V) {
      var K = V.type - S1.ContentType.change_cipher_spec;
      var H = oL0[F.entity][F.expect];
      if (K in H) {
        H[K](F, V);
      } else {
        S1.handleUnexpected(F, V);
      }
    }
    function J(F) {
      var V = 0;
      var K = F.input;
      var H = K.length();
      if (H < 5) {
        V = 5 - H;
      } else {
        F.record = {
          type: K.getByte(),
          version: {
            major: K.getByte(),
            minor: K.getByte()
          },
          length: K.getInt16(),
          fragment: gA.util.createBuffer(),
          ready: false
        };
        var z = F.record.version.major === F.version.major;
        if (z && F.session && F.session.version) {
          z = F.record.version.minor === F.version.minor;
        }
        if (!z) {
          F.error(F, {
            message: "Incompatible TLS version.",
            send: true,
            alert: {
              level: S1.Alert.Level.fatal,
              description: S1.Alert.Description.protocol_version
            }
          });
        }
      }
      return V;
    }
    function X(F) {
      var V = 0;
      var K = F.input;
      var H = K.length();
      if (H < F.record.length) {
        V = F.record.length - H;
      } else {
        F.record.fragment.putBytes(K.getBytes(F.record.length));
        K.compact();
        var z = F.state.current.read;
        if (z.update(F, F.record)) {
          if (F.fragmented !== null) {
            if (F.fragmented.type === F.record.type) {
              F.fragmented.fragment.putBuffer(F.record.fragment);
              F.record = F.fragmented;
            } else {
              F.error(F, {
                message: "Invalid fragmented record.",
                send: true,
                alert: {
                  level: S1.Alert.Level.fatal,
                  description: S1.Alert.Description.unexpected_message
                }
              });
            }
          }
          F.record.ready = true;
        }
      }
      return V;
    }
    I.handshake = function (F) {
      if (I.entity !== S1.ConnectionEnd.client) {
        I.error(I, {
          message: "Cannot initiate handshake as a server.",
          fatal: false
        });
      } else if (I.handshaking) {
        I.error(I, {
          message: "Handshake already in progress.",
          fatal: false
        });
      } else {
        if (I.fail && !I.open && I.handshakes === 0) {
          I.fail = false;
        }
        I.handshaking = true;
        F = F || "";
        var V = null;
        if (F.length > 0) {
          if (I.sessionCache) {
            V = I.sessionCache.getSession(F);
          }
          if (V === null) {
            F = "";
          }
        }
        if (F.length === 0 && I.sessionCache) {
          V = I.sessionCache.getSession();
          if (V !== null) {
            F = V.id;
          }
        }
        I.session = {
          id: F,
          version: null,
          cipherSuite: null,
          compressionMethod: null,
          serverCertificate: null,
          certificateRequest: null,
          clientCertificate: null,
          sp: {},
          md5: gA.md.md5.create(),
          sha1: gA.md.sha1.create()
        };
        if (V) {
          I.version = V.version;
          I.session.sp = V.sp;
        }
        I.session.sp.client_random = S1.createRandom().getBytes();
        I.open = true;
        S1.queue(I, S1.createRecord(I, {
          type: S1.ContentType.handshake,
          data: S1.createClientHello(I)
        }));
        S1.flush(I);
      }
    };
    I.process = function (F) {
      var V = 0;
      if (F) {
        I.input.putBytes(F);
      }
      if (!I.fail) {
        if (I.record !== null && I.record.ready && I.record.fragment.isEmpty()) {
          I.record = null;
        }
        if (I.record === null) {
          V = J(I);
        }
        if (!I.fail && I.record !== null && !I.record.ready) {
          V = X(I);
        }
        if (!I.fail && I.record !== null && I.record.ready) {
          W(I, I.record);
        }
      }
      return V;
    };
    I.prepare = function (F) {
      S1.queue(I, S1.createRecord(I, {
        type: S1.ContentType.application_data,
        data: gA.util.createBuffer(F)
      }));
      return S1.flush(I);
    };
    I.prepareHeartbeatRequest = function (F, V) {
      if (F instanceof gA.util.ByteBuffer) {
        F = F.bytes();
      }
      if (typeof V === "undefined") {
        V = F.length;
      }
      I.expectedHeartbeatPayload = F;
      S1.queue(I, S1.createRecord(I, {
        type: S1.ContentType.heartbeat,
        data: S1.createHeartbeat(S1.HeartbeatMessageType.heartbeat_request, F, V)
      }));
      return S1.flush(I);
    };
    I.close = function (F) {
      if (!I.fail && I.sessionCache && I.session) {
        var V = {
          id: I.session.id,
          version: I.session.version,
          sp: I.session.sp
        };
        V.sp.keys = null;
        I.sessionCache.setSession(V.id, V);
      }
      if (I.open) {
        I.open = false;
        I.input.clear();
        if (I.isConnected || I.handshaking) {
          I.isConnected = I.handshaking = false;
          S1.queue(I, S1.createAlert(I, {
            level: S1.Alert.Level.warning,
            description: S1.Alert.Description.close_notify
          }));
          S1.flush(I);
        }
        I.closed(I);
      }
      I.reset(F);
    };
    return I;
  };
  tjB.exports = gA.tls = gA.tls || {};
  for (rY1 in S1) {
    if (typeof S1[rY1] !== "function") {
      gA.tls[rY1] = S1[rY1];
    }
  }
  var rY1;
  gA.tls.prf_tls1 = Af1;
  gA.tls.hmac_sha1 = Oz5;
  gA.tls.createSessionCache = S1.createSessionCache;
  gA.tls.createConnection = S1.createConnection;
}
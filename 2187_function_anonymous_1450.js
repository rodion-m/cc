(pc8, ok2) => {
  var {
    defineProperty: uT1,
    getOwnPropertyDescriptor: y96,
    getOwnPropertyNames: k96
  } = Object;
  var _96 = Object.prototype.hasOwnProperty;
  var mT1 = (A, B) => uT1(A, "name", {
    value: B,
    configurable: true
  });
  var x96 = (A, B) => {
    for (var Q in B) {
      uT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var v96 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of k96(B)) {
        if (!_96.call(A, G) && G !== Q) {
          uT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = y96(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var b96 = A => v96(uT1({}, "__esModule", {
    value: true
  }), A);
  var ck2 = {};
  x96(ck2, {
    AlgorithmId: () => nk2,
    EndpointURLScheme: () => ik2,
    FieldPosition: () => ak2,
    HttpApiKeyAuthLocation: () => pk2,
    HttpAuthLocation: () => lk2,
    IniSectionType: () => sk2,
    RequestHandlerProtocol: () => rk2,
    SMITHY_CONTEXT_KEY: () => m96,
    getDefaultClientConfiguration: () => g96,
    resolveDefaultRuntimeConfig: () => u96
  });
  ok2.exports = b96(ck2);
  var lk2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(lk2 || {});
  var pk2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(pk2 || {});
  var ik2 = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(ik2 || {});
  var nk2 = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(nk2 || {});
  var f96 = mT1(A => {
    let B = [];
    if (A.sha256 !== undefined) {
      B.push({
        algorithmId: () => "sha256",
        checksumConstructor: () => A.sha256
      });
    }
    if (A.md5 != null) {
      B.push({
        algorithmId: () => "md5",
        checksumConstructor: () => A.md5
      });
    }
    return {
      addChecksumAlgorithm(Q) {
        B.push(Q);
      },
      checksumAlgorithms() {
        return B;
      }
    };
  }, "getChecksumConfiguration");
  var h96 = mT1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var g96 = mT1(A => {
    return f96(A);
  }, "getDefaultClientConfiguration");
  var u96 = mT1(A => {
    return h96(A);
  }, "resolveDefaultRuntimeConfig");
  var ak2 = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(ak2 || {});
  var m96 = "__smithy_context";
  var sk2 = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(sk2 || {});
  var rk2 = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(rk2 || {});
}
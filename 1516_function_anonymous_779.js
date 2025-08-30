(oX8, oKA) => {
  var {
    defineProperty: qD1,
    getOwnPropertyDescriptor: DJ9,
    getOwnPropertyNames: CJ9
  } = Object;
  var UJ9 = Object.prototype.hasOwnProperty;
  var ND1 = (A, B) => qD1(A, "name", {
    value: B,
    configurable: true
  });
  var EJ9 = (A, B) => {
    for (var Q in B) {
      qD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var $J9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of CJ9(B)) {
        if (!UJ9.call(A, G) && G !== Q) {
          qD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = DJ9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var wJ9 = A => $J9(qD1({}, "__esModule", {
    value: true
  }), A);
  var cKA = {};
  EJ9(cKA, {
    AlgorithmId: () => nKA,
    EndpointURLScheme: () => iKA,
    FieldPosition: () => aKA,
    HttpApiKeyAuthLocation: () => pKA,
    HttpAuthLocation: () => lKA,
    IniSectionType: () => sKA,
    RequestHandlerProtocol: () => rKA,
    SMITHY_CONTEXT_KEY: () => OJ9,
    getDefaultClientConfiguration: () => LJ9,
    resolveDefaultRuntimeConfig: () => MJ9
  });
  oKA.exports = wJ9(cKA);
  var lKA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(lKA || {});
  var pKA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(pKA || {});
  var iKA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(iKA || {});
  var nKA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(nKA || {});
  var qJ9 = ND1(A => {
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
  var NJ9 = ND1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var LJ9 = ND1(A => {
    return qJ9(A);
  }, "getDefaultClientConfiguration");
  var MJ9 = ND1(A => {
    return NJ9(A);
  }, "resolveDefaultRuntimeConfig");
  var aKA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(aKA || {});
  var OJ9 = "__smithy_context";
  var sKA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(sKA || {});
  var rKA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(rKA || {});
}
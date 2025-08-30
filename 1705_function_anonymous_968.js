(mC8, TfA) => {
  var {
    defineProperty: qE1,
    getOwnPropertyDescriptor: Qi9,
    getOwnPropertyNames: Zi9
  } = Object;
  var Gi9 = Object.prototype.hasOwnProperty;
  var NE1 = (A, B) => qE1(A, "name", {
    value: B,
    configurable: true
  });
  var Yi9 = (A, B) => {
    for (var Q in B) {
      qE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Ii9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Zi9(B)) {
        if (!Gi9.call(A, G) && G !== Q) {
          qE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Qi9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Wi9 = A => Ii9(qE1({}, "__esModule", {
    value: true
  }), A);
  var $fA = {};
  Yi9($fA, {
    AlgorithmId: () => LfA,
    EndpointURLScheme: () => NfA,
    FieldPosition: () => MfA,
    HttpApiKeyAuthLocation: () => qfA,
    HttpAuthLocation: () => wfA,
    IniSectionType: () => OfA,
    RequestHandlerProtocol: () => RfA,
    SMITHY_CONTEXT_KEY: () => Ki9,
    getDefaultClientConfiguration: () => Fi9,
    resolveDefaultRuntimeConfig: () => Vi9
  });
  TfA.exports = Wi9($fA);
  var wfA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(wfA || {});
  var qfA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(qfA || {});
  var NfA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(NfA || {});
  var LfA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(LfA || {});
  var Ji9 = NE1(A => {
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
  var Xi9 = NE1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var Fi9 = NE1(A => {
    return Ji9(A);
  }, "getDefaultClientConfiguration");
  var Vi9 = NE1(A => {
    return Xi9(A);
  }, "resolveDefaultRuntimeConfig");
  var MfA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(MfA || {});
  var Ki9 = "__smithy_context";
  var OfA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(OfA || {});
  var RfA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(RfA || {});
}
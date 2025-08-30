(uU8, tmA) => {
  var {
    defineProperty: X$1,
    getOwnPropertyDescriptor: ft9,
    getOwnPropertyNames: ht9
  } = Object;
  var gt9 = Object.prototype.hasOwnProperty;
  var F$1 = (A, B) => X$1(A, "name", {
    value: B,
    configurable: true
  });
  var ut9 = (A, B) => {
    for (var Q in B) {
      X$1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var mt9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ht9(B)) {
        if (!gt9.call(A, G) && G !== Q) {
          X$1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ft9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var dt9 = A => mt9(X$1({}, "__esModule", {
    value: true
  }), A);
  var lmA = {};
  ut9(lmA, {
    AlgorithmId: () => amA,
    EndpointURLScheme: () => nmA,
    FieldPosition: () => smA,
    HttpApiKeyAuthLocation: () => imA,
    HttpAuthLocation: () => pmA,
    IniSectionType: () => rmA,
    RequestHandlerProtocol: () => omA,
    SMITHY_CONTEXT_KEY: () => nt9,
    getDefaultClientConfiguration: () => pt9,
    resolveDefaultRuntimeConfig: () => it9
  });
  tmA.exports = dt9(lmA);
  var pmA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(pmA || {});
  var imA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(imA || {});
  var nmA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(nmA || {});
  var amA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(amA || {});
  var ct9 = F$1(A => {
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
  var lt9 = F$1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var pt9 = F$1(A => {
    return ct9(A);
  }, "getDefaultClientConfiguration");
  var it9 = F$1(A => {
    return lt9(A);
  }, "resolveDefaultRuntimeConfig");
  var smA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(smA || {});
  var nt9 = "__smithy_context";
  var rmA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(rmA || {});
  var omA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(omA || {});
}
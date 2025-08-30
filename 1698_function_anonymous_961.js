(PC8, IbA) => {
  var {
    defineProperty: XE1,
    getOwnPropertyDescriptor: ll9,
    getOwnPropertyNames: pl9
  } = Object;
  var il9 = Object.prototype.hasOwnProperty;
  var FE1 = (A, B) => XE1(A, "name", {
    value: B,
    configurable: true
  });
  var nl9 = (A, B) => {
    for (var Q in B) {
      XE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var al9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of pl9(B)) {
        if (!il9.call(A, G) && G !== Q) {
          XE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = ll9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var sl9 = A => al9(XE1({}, "__esModule", {
    value: true
  }), A);
  var tvA = {};
  nl9(tvA, {
    AlgorithmId: () => QbA,
    EndpointURLScheme: () => BbA,
    FieldPosition: () => ZbA,
    HttpApiKeyAuthLocation: () => AbA,
    HttpAuthLocation: () => evA,
    IniSectionType: () => GbA,
    RequestHandlerProtocol: () => YbA,
    SMITHY_CONTEXT_KEY: () => Ap9,
    getDefaultClientConfiguration: () => tl9,
    resolveDefaultRuntimeConfig: () => el9
  });
  IbA.exports = sl9(tvA);
  var evA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(evA || {});
  var AbA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(AbA || {});
  var BbA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(BbA || {});
  var QbA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(QbA || {});
  var rl9 = FE1(A => {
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
  var ol9 = FE1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var tl9 = FE1(A => {
    return rl9(A);
  }, "getDefaultClientConfiguration");
  var el9 = FE1(A => {
    return ol9(A);
  }, "resolveDefaultRuntimeConfig");
  var ZbA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(ZbA || {});
  var Ap9 = "__smithy_context";
  var GbA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(GbA || {});
  var YbA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(YbA || {});
}
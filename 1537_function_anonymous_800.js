(MF8, MzA) => {
  var {
    defineProperty: kD1,
    getOwnPropertyDescriptor: UF9,
    getOwnPropertyNames: EF9
  } = Object;
  var $F9 = Object.prototype.hasOwnProperty;
  var _D1 = (A, B) => kD1(A, "name", {
    value: B,
    configurable: true
  });
  var wF9 = (A, B) => {
    for (var Q in B) {
      kD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var qF9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of EF9(B)) {
        if (!$F9.call(A, G) && G !== Q) {
          kD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = UF9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var NF9 = A => qF9(kD1({}, "__esModule", {
    value: true
  }), A);
  var CzA = {};
  wF9(CzA, {
    AlgorithmId: () => wzA,
    EndpointURLScheme: () => $zA,
    FieldPosition: () => qzA,
    HttpApiKeyAuthLocation: () => EzA,
    HttpAuthLocation: () => UzA,
    IniSectionType: () => NzA,
    RequestHandlerProtocol: () => LzA,
    SMITHY_CONTEXT_KEY: () => TF9,
    getDefaultClientConfiguration: () => OF9,
    resolveDefaultRuntimeConfig: () => RF9
  });
  MzA.exports = NF9(CzA);
  var UzA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(UzA || {});
  var EzA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(EzA || {});
  var $zA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })($zA || {});
  var wzA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(wzA || {});
  var LF9 = _D1(A => {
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
  var MF9 = _D1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var OF9 = _D1(A => {
    return LF9(A);
  }, "getDefaultClientConfiguration");
  var RF9 = _D1(A => {
    return MF9(A);
  }, "resolveDefaultRuntimeConfig");
  var qzA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(qzA || {});
  var TF9 = "__smithy_context";
  var NzA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(NzA || {});
  var LzA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(LzA || {});
}
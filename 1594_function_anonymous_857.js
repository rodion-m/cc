(yK8, YqA) => {
  var {
    defineProperty: fC1,
    getOwnPropertyDescriptor: Kq9,
    getOwnPropertyNames: Hq9
  } = Object;
  var zq9 = Object.prototype.hasOwnProperty;
  var hC1 = (A, B) => fC1(A, "name", {
    value: B,
    configurable: true
  });
  var Dq9 = (A, B) => {
    for (var Q in B) {
      fC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Cq9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Hq9(B)) {
        if (!zq9.call(A, G) && G !== Q) {
          fC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Kq9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Uq9 = A => Cq9(fC1({}, "__esModule", {
    value: true
  }), A);
  var owA = {};
  Dq9(owA, {
    AlgorithmId: () => BqA,
    EndpointURLScheme: () => AqA,
    FieldPosition: () => QqA,
    HttpApiKeyAuthLocation: () => ewA,
    HttpAuthLocation: () => twA,
    IniSectionType: () => ZqA,
    RequestHandlerProtocol: () => GqA,
    SMITHY_CONTEXT_KEY: () => Nq9,
    getDefaultClientConfiguration: () => wq9,
    resolveDefaultRuntimeConfig: () => qq9
  });
  YqA.exports = Uq9(owA);
  var twA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(twA || {});
  var ewA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(ewA || {});
  var AqA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(AqA || {});
  var BqA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(BqA || {});
  var Eq9 = hC1(A => {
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
  var $q9 = hC1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var wq9 = hC1(A => {
    return Eq9(A);
  }, "getDefaultClientConfiguration");
  var qq9 = hC1(A => {
    return $q9(A);
  }, "resolveDefaultRuntimeConfig");
  var QqA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(QqA || {});
  var Nq9 = "__smithy_context";
  var ZqA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(ZqA || {});
  var GqA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(GqA || {});
}
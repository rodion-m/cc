(nl8, zh2) => {
  var {
    defineProperty: bP1,
    getOwnPropertyDescriptor: EG6,
    getOwnPropertyNames: $G6
  } = Object;
  var wG6 = Object.prototype.hasOwnProperty;
  var fP1 = (A, B) => bP1(A, "name", {
    value: B,
    configurable: true
  });
  var qG6 = (A, B) => {
    for (var Q in B) {
      bP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var NG6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of $G6(B)) {
        if (!wG6.call(A, G) && G !== Q) {
          bP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = EG6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var LG6 = A => NG6(bP1({}, "__esModule", {
    value: true
  }), A);
  var Ih2 = {};
  qG6(Ih2, {
    AlgorithmId: () => Fh2,
    EndpointURLScheme: () => Xh2,
    FieldPosition: () => Vh2,
    HttpApiKeyAuthLocation: () => Jh2,
    HttpAuthLocation: () => Wh2,
    IniSectionType: () => Kh2,
    RequestHandlerProtocol: () => Hh2,
    SMITHY_CONTEXT_KEY: () => PG6,
    getDefaultClientConfiguration: () => RG6,
    resolveDefaultRuntimeConfig: () => TG6
  });
  zh2.exports = LG6(Ih2);
  var Wh2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(Wh2 || {});
  var Jh2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(Jh2 || {});
  var Xh2 = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(Xh2 || {});
  var Fh2 = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(Fh2 || {});
  var MG6 = fP1(A => {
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
  var OG6 = fP1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var RG6 = fP1(A => {
    return MG6(A);
  }, "getDefaultClientConfiguration");
  var TG6 = fP1(A => {
    return OG6(A);
  }, "resolveDefaultRuntimeConfig");
  var Vh2 = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(Vh2 || {});
  var PG6 = "__smithy_context";
  var Kh2 = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(Kh2 || {});
  var Hh2 = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(Hh2 || {});
}
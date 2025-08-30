(yp8, pu2) => {
  var {
    defineProperty: GS1,
    getOwnPropertyDescriptor: oI6,
    getOwnPropertyNames: tI6
  } = Object;
  var eI6 = Object.prototype.hasOwnProperty;
  var YS1 = (A, B) => GS1(A, "name", {
    value: B,
    configurable: true
  });
  var AW6 = (A, B) => {
    for (var Q in B) {
      GS1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var BW6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of tI6(B)) {
        if (!eI6.call(A, G) && G !== Q) {
          GS1(A, G, {
            get: () => B[G],
            enumerable: !(Z = oI6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var QW6 = A => BW6(GS1({}, "__esModule", {
    value: true
  }), A);
  var fu2 = {};
  AW6(fu2, {
    AlgorithmId: () => mu2,
    EndpointURLScheme: () => uu2,
    FieldPosition: () => du2,
    HttpApiKeyAuthLocation: () => gu2,
    HttpAuthLocation: () => hu2,
    IniSectionType: () => cu2,
    RequestHandlerProtocol: () => lu2,
    SMITHY_CONTEXT_KEY: () => WW6,
    getDefaultClientConfiguration: () => YW6,
    resolveDefaultRuntimeConfig: () => IW6
  });
  pu2.exports = QW6(fu2);
  var hu2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(hu2 || {});
  var gu2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(gu2 || {});
  var uu2 = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(uu2 || {});
  var mu2 = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(mu2 || {});
  var ZW6 = YS1(A => {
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
  var GW6 = YS1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var YW6 = YS1(A => {
    return ZW6(A);
  }, "getDefaultClientConfiguration");
  var IW6 = YS1(A => {
    return GW6(A);
  }, "resolveDefaultRuntimeConfig");
  var du2 = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(du2 || {});
  var WW6 = "__smithy_context";
  var cu2 = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(cu2 || {});
  var lu2 = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(lu2 || {});
}
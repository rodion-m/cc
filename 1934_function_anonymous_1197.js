(SM8, jZ2) => {
  var {
    defineProperty: PN1,
    getOwnPropertyDescriptor: nN4,
    getOwnPropertyNames: aN4
  } = Object;
  var sN4 = Object.prototype.hasOwnProperty;
  var SN1 = (A, B) => PN1(A, "name", {
    value: B,
    configurable: true
  });
  var rN4 = (A, B) => {
    for (var Q in B) {
      PN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var oN4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of aN4(B)) {
        if (!sN4.call(A, G) && G !== Q) {
          PN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = nN4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var tN4 = A => oN4(PN1({}, "__esModule", {
    value: true
  }), A);
  var NZ2 = {};
  rN4(NZ2, {
    AlgorithmId: () => RZ2,
    EndpointURLScheme: () => OZ2,
    FieldPosition: () => TZ2,
    HttpApiKeyAuthLocation: () => MZ2,
    HttpAuthLocation: () => LZ2,
    IniSectionType: () => PZ2,
    RequestHandlerProtocol: () => SZ2,
    SMITHY_CONTEXT_KEY: () => ZL4,
    getDefaultClientConfiguration: () => BL4,
    resolveDefaultRuntimeConfig: () => QL4
  });
  jZ2.exports = tN4(NZ2);
  var LZ2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(LZ2 || {});
  var MZ2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(MZ2 || {});
  var OZ2 = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(OZ2 || {});
  var RZ2 = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(RZ2 || {});
  var eN4 = SN1(A => {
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
  var AL4 = SN1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var BL4 = SN1(A => {
    return eN4(A);
  }, "getDefaultClientConfiguration");
  var QL4 = SN1(A => {
    return AL4(A);
  }, "resolveDefaultRuntimeConfig");
  var TZ2 = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(TZ2 || {});
  var ZL4 = "__smithy_context";
  var PZ2 = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(PZ2 || {});
  var SZ2 = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(SZ2 || {});
}
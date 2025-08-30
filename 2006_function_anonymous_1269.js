(JT8, Zz2) => {
  var {
    defineProperty: bL1,
    getOwnPropertyDescriptor: Lb4,
    getOwnPropertyNames: Mb4
  } = Object;
  var Ob4 = Object.prototype.hasOwnProperty;
  var fL1 = (A, B) => bL1(A, "name", {
    value: B,
    configurable: true
  });
  var Rb4 = (A, B) => {
    for (var Q in B) {
      bL1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Tb4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Mb4(B)) {
        if (!Ob4.call(A, G) && G !== Q) {
          bL1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Lb4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Pb4 = A => Tb4(bL1({}, "__esModule", {
    value: true
  }), A);
  var sH2 = {};
  Rb4(sH2, {
    AlgorithmId: () => eH2,
    EndpointURLScheme: () => tH2,
    FieldPosition: () => Az2,
    HttpApiKeyAuthLocation: () => oH2,
    HttpAuthLocation: () => rH2,
    IniSectionType: () => Bz2,
    RequestHandlerProtocol: () => Qz2,
    SMITHY_CONTEXT_KEY: () => _b4,
    getDefaultClientConfiguration: () => yb4,
    resolveDefaultRuntimeConfig: () => kb4
  });
  Zz2.exports = Pb4(sH2);
  var rH2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(rH2 || {});
  var oH2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(oH2 || {});
  var tH2 = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(tH2 || {});
  var eH2 = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(eH2 || {});
  var Sb4 = fL1(A => {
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
  var jb4 = fL1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var yb4 = fL1(A => {
    return Sb4(A);
  }, "getDefaultClientConfiguration");
  var kb4 = fL1(A => {
    return jb4(A);
  }, "resolveDefaultRuntimeConfig");
  var Az2 = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(Az2 || {});
  var _b4 = "__smithy_context";
  var Bz2 = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(Bz2 || {});
  var Qz2 = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(Qz2 || {});
}
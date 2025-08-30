(sX8, fKA) => {
  var {
    defineProperty: ED1,
    getOwnPropertyDescriptor: rW9,
    getOwnPropertyNames: oW9
  } = Object;
  var tW9 = Object.prototype.hasOwnProperty;
  var $D1 = (A, B) => ED1(A, "name", {
    value: B,
    configurable: true
  });
  var eW9 = (A, B) => {
    for (var Q in B) {
      ED1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var AJ9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of oW9(B)) {
        if (!tW9.call(A, G) && G !== Q) {
          ED1(A, G, {
            get: () => B[G],
            enumerable: !(Z = rW9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var BJ9 = A => AJ9(ED1({}, "__esModule", {
    value: true
  }), A);
  var SKA = {};
  eW9(SKA, {
    AlgorithmId: () => _KA,
    EndpointURLScheme: () => kKA,
    FieldPosition: () => xKA,
    HttpApiKeyAuthLocation: () => yKA,
    HttpAuthLocation: () => jKA,
    IniSectionType: () => vKA,
    RequestHandlerProtocol: () => bKA,
    SMITHY_CONTEXT_KEY: () => IJ9,
    getDefaultClientConfiguration: () => GJ9,
    resolveDefaultRuntimeConfig: () => YJ9
  });
  fKA.exports = BJ9(SKA);
  var jKA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(jKA || {});
  var yKA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(yKA || {});
  var kKA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(kKA || {});
  var _KA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(_KA || {});
  var QJ9 = $D1(A => {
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
  var ZJ9 = $D1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var GJ9 = $D1(A => {
    return QJ9(A);
  }, "getDefaultClientConfiguration");
  var YJ9 = $D1(A => {
    return ZJ9(A);
  }, "resolveDefaultRuntimeConfig");
  var xKA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(xKA || {});
  var IJ9 = "__smithy_context";
  var vKA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(vKA || {});
  var bKA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(bKA || {});
}
(uK8, _qA) => {
  var {
    defineProperty: mC1,
    getOwnPropertyDescriptor: BN9,
    getOwnPropertyNames: QN9
  } = Object;
  var ZN9 = Object.prototype.hasOwnProperty;
  var dC1 = (A, B) => mC1(A, "name", {
    value: B,
    configurable: true
  });
  var GN9 = (A, B) => {
    for (var Q in B) {
      mC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var YN9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of QN9(B)) {
        if (!ZN9.call(A, G) && G !== Q) {
          mC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = BN9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var IN9 = A => YN9(mC1({}, "__esModule", {
    value: true
  }), A);
  var OqA = {};
  GN9(OqA, {
    AlgorithmId: () => SqA,
    EndpointURLScheme: () => PqA,
    FieldPosition: () => jqA,
    HttpApiKeyAuthLocation: () => TqA,
    HttpAuthLocation: () => RqA,
    IniSectionType: () => yqA,
    RequestHandlerProtocol: () => kqA,
    SMITHY_CONTEXT_KEY: () => VN9,
    getDefaultClientConfiguration: () => XN9,
    resolveDefaultRuntimeConfig: () => FN9
  });
  _qA.exports = IN9(OqA);
  var RqA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(RqA || {});
  var TqA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(TqA || {});
  var PqA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(PqA || {});
  var SqA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(SqA || {});
  var WN9 = dC1(A => {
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
  var JN9 = dC1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var XN9 = dC1(A => {
    return WN9(A);
  }, "getDefaultClientConfiguration");
  var FN9 = dC1(A => {
    return JN9(A);
  }, "resolveDefaultRuntimeConfig");
  var jqA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(jqA || {});
  var VN9 = "__smithy_context";
  var yqA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(yqA || {});
  var kqA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(kqA || {});
}
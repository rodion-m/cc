(aX8, PKA) => {
  var {
    defineProperty: CD1,
    getOwnPropertyDescriptor: gW9,
    getOwnPropertyNames: uW9
  } = Object;
  var mW9 = Object.prototype.hasOwnProperty;
  var UD1 = (A, B) => CD1(A, "name", {
    value: B,
    configurable: true
  });
  var dW9 = (A, B) => {
    for (var Q in B) {
      CD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var cW9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of uW9(B)) {
        if (!mW9.call(A, G) && G !== Q) {
          CD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = gW9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var lW9 = A => cW9(CD1({}, "__esModule", {
    value: true
  }), A);
  var wKA = {};
  dW9(wKA, {
    AlgorithmId: () => MKA,
    EndpointURLScheme: () => LKA,
    FieldPosition: () => OKA,
    HttpApiKeyAuthLocation: () => NKA,
    HttpAuthLocation: () => qKA,
    IniSectionType: () => RKA,
    RequestHandlerProtocol: () => TKA,
    SMITHY_CONTEXT_KEY: () => sW9,
    getDefaultClientConfiguration: () => nW9,
    resolveDefaultRuntimeConfig: () => aW9
  });
  PKA.exports = lW9(wKA);
  var qKA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(qKA || {});
  var NKA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(NKA || {});
  var LKA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(LKA || {});
  var MKA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(MKA || {});
  var pW9 = UD1(A => {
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
  var iW9 = UD1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var nW9 = UD1(A => {
    return pW9(A);
  }, "getDefaultClientConfiguration");
  var aW9 = UD1(A => {
    return iW9(A);
  }, "resolveDefaultRuntimeConfig");
  var OKA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(OKA || {});
  var sW9 = "__smithy_context";
  var RKA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(RKA || {});
  var TKA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(TKA || {});
}
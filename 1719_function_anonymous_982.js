(zU8, egA) => {
  var {
    defineProperty: nE1,
    getOwnPropertyDescriptor: xs9,
    getOwnPropertyNames: vs9
  } = Object;
  var bs9 = Object.prototype.hasOwnProperty;
  var aE1 = (A, B) => nE1(A, "name", {
    value: B,
    configurable: true
  });
  var fs9 = (A, B) => {
    for (var Q in B) {
      nE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var hs9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of vs9(B)) {
        if (!bs9.call(A, G) && G !== Q) {
          nE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = xs9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var gs9 = A => hs9(nE1({}, "__esModule", {
    value: true
  }), A);
  var pgA = {};
  fs9(pgA, {
    AlgorithmId: () => sgA,
    EndpointURLScheme: () => agA,
    FieldPosition: () => rgA,
    HttpApiKeyAuthLocation: () => ngA,
    HttpAuthLocation: () => igA,
    IniSectionType: () => ogA,
    RequestHandlerProtocol: () => tgA,
    SMITHY_CONTEXT_KEY: () => ls9,
    getDefaultClientConfiguration: () => ds9,
    resolveDefaultRuntimeConfig: () => cs9
  });
  egA.exports = gs9(pgA);
  var igA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(igA || {});
  var ngA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(ngA || {});
  var agA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(agA || {});
  var sgA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(sgA || {});
  var us9 = aE1(A => {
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
  var ms9 = aE1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var ds9 = aE1(A => {
    return us9(A);
  }, "getDefaultClientConfiguration");
  var cs9 = aE1(A => {
    return ms9(A);
  }, "resolveDefaultRuntimeConfig");
  var rgA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(rgA || {});
  var ls9 = "__smithy_context";
  var ogA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(ogA || {});
  var tgA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(tgA || {});
}
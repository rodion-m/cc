(vC8, bbA) => {
  var {
    defineProperty: DE1,
    getOwnPropertyDescriptor: _p9,
    getOwnPropertyNames: xp9
  } = Object;
  var vp9 = Object.prototype.hasOwnProperty;
  var CE1 = (A, B) => DE1(A, "name", {
    value: B,
    configurable: true
  });
  var bp9 = (A, B) => {
    for (var Q in B) {
      DE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var fp9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of xp9(B)) {
        if (!vp9.call(A, G) && G !== Q) {
          DE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = _p9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var hp9 = A => fp9(DE1({}, "__esModule", {
    value: true
  }), A);
  var PbA = {};
  bp9(PbA, {
    AlgorithmId: () => kbA,
    EndpointURLScheme: () => ybA,
    FieldPosition: () => _bA,
    HttpApiKeyAuthLocation: () => jbA,
    HttpAuthLocation: () => SbA,
    IniSectionType: () => xbA,
    RequestHandlerProtocol: () => vbA,
    SMITHY_CONTEXT_KEY: () => cp9,
    getDefaultClientConfiguration: () => mp9,
    resolveDefaultRuntimeConfig: () => dp9
  });
  bbA.exports = hp9(PbA);
  var SbA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(SbA || {});
  var jbA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(jbA || {});
  var ybA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(ybA || {});
  var kbA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(kbA || {});
  var gp9 = CE1(A => {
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
  var up9 = CE1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var mp9 = CE1(A => {
    return gp9(A);
  }, "getDefaultClientConfiguration");
  var dp9 = CE1(A => {
    return up9(A);
  }, "resolveDefaultRuntimeConfig");
  var _bA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(_bA || {});
  var cp9 = "__smithy_context";
  var xbA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(xbA || {});
  var vbA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(vbA || {});
}
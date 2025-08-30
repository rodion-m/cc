(sK8, NNA) => {
  var {
    defineProperty: oC1,
    getOwnPropertyDescriptor: kL9,
    getOwnPropertyNames: _L9
  } = Object;
  var xL9 = Object.prototype.hasOwnProperty;
  var tC1 = (A, B) => oC1(A, "name", {
    value: B,
    configurable: true
  });
  var vL9 = (A, B) => {
    for (var Q in B) {
      oC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var bL9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of _L9(B)) {
        if (!xL9.call(A, G) && G !== Q) {
          oC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = kL9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var fL9 = A => bL9(oC1({}, "__esModule", {
    value: true
  }), A);
  var zNA = {};
  vL9(zNA, {
    AlgorithmId: () => ENA,
    EndpointURLScheme: () => UNA,
    FieldPosition: () => $NA,
    HttpApiKeyAuthLocation: () => CNA,
    HttpAuthLocation: () => DNA,
    IniSectionType: () => wNA,
    RequestHandlerProtocol: () => qNA,
    SMITHY_CONTEXT_KEY: () => dL9,
    getDefaultClientConfiguration: () => uL9,
    resolveDefaultRuntimeConfig: () => mL9
  });
  NNA.exports = fL9(zNA);
  var DNA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(DNA || {});
  var CNA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(CNA || {});
  var UNA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(UNA || {});
  var ENA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(ENA || {});
  var hL9 = tC1(A => {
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
  var gL9 = tC1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var uL9 = tC1(A => {
    return hL9(A);
  }, "getDefaultClientConfiguration");
  var mL9 = tC1(A => {
    return gL9(A);
  }, "resolveDefaultRuntimeConfig");
  var $NA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })($NA || {});
  var dL9 = "__smithy_context";
  var wNA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(wNA || {});
  var qNA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(qNA || {});
}
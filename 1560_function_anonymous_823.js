(NV8, YUA) => {
  var {
    defineProperty: BC1,
    getOwnPropertyDescriptor: sz9,
    getOwnPropertyNames: rz9
  } = Object;
  var oz9 = Object.prototype.hasOwnProperty;
  var QC1 = (A, B) => BC1(A, "name", {
    value: B,
    configurable: true
  });
  var tz9 = (A, B) => {
    for (var Q in B) {
      BC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var ez9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of rz9(B)) {
        if (!oz9.call(A, G) && G !== Q) {
          BC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = sz9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var AD9 = A => ez9(BC1({}, "__esModule", {
    value: true
  }), A);
  var oCA = {};
  tz9(oCA, {
    AlgorithmId: () => BUA,
    EndpointURLScheme: () => AUA,
    FieldPosition: () => QUA,
    HttpApiKeyAuthLocation: () => eCA,
    HttpAuthLocation: () => tCA,
    IniSectionType: () => ZUA,
    RequestHandlerProtocol: () => GUA,
    SMITHY_CONTEXT_KEY: () => YD9,
    getDefaultClientConfiguration: () => ZD9,
    resolveDefaultRuntimeConfig: () => GD9
  });
  YUA.exports = AD9(oCA);
  var tCA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(tCA || {});
  var eCA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(eCA || {});
  var AUA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(AUA || {});
  var BUA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(BUA || {});
  var BD9 = QC1(A => {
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
  var QD9 = QC1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var ZD9 = QC1(A => {
    return BD9(A);
  }, "getDefaultClientConfiguration");
  var GD9 = QC1(A => {
    return QD9(A);
  }, "resolveDefaultRuntimeConfig");
  var QUA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(QUA || {});
  var YD9 = "__smithy_context";
  var ZUA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(ZUA || {});
  var GUA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(GUA || {});
}
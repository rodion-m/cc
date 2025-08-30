(vF8, JDA) => {
  var {
    defineProperty: fD1,
    getOwnPropertyDescriptor: NV9,
    getOwnPropertyNames: LV9
  } = Object;
  var MV9 = Object.prototype.hasOwnProperty;
  var hD1 = (A, B) => fD1(A, "name", {
    value: B,
    configurable: true
  });
  var OV9 = (A, B) => {
    for (var Q in B) {
      fD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var RV9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of LV9(B)) {
        if (!MV9.call(A, G) && G !== Q) {
          fD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = NV9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var TV9 = A => RV9(fD1({}, "__esModule", {
    value: true
  }), A);
  var ADA = {};
  OV9(ADA, {
    AlgorithmId: () => GDA,
    EndpointURLScheme: () => ZDA,
    FieldPosition: () => YDA,
    HttpApiKeyAuthLocation: () => QDA,
    HttpAuthLocation: () => BDA,
    IniSectionType: () => IDA,
    RequestHandlerProtocol: () => WDA,
    SMITHY_CONTEXT_KEY: () => kV9,
    getDefaultClientConfiguration: () => jV9,
    resolveDefaultRuntimeConfig: () => yV9
  });
  JDA.exports = TV9(ADA);
  var BDA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(BDA || {});
  var QDA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(QDA || {});
  var ZDA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(ZDA || {});
  var GDA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(GDA || {});
  var PV9 = hD1(A => {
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
  var SV9 = hD1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var jV9 = hD1(A => {
    return PV9(A);
  }, "getDefaultClientConfiguration");
  var yV9 = hD1(A => {
    return SV9(A);
  }, "resolveDefaultRuntimeConfig");
  var YDA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(YDA || {});
  var kV9 = "__smithy_context";
  var IDA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(IDA || {});
  var WDA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(WDA || {});
}
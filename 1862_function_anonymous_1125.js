(KN8, cA2) => {
  var {
    defineProperty: Lq1,
    getOwnPropertyDescriptor: CX4,
    getOwnPropertyNames: UX4
  } = Object;
  var EX4 = Object.prototype.hasOwnProperty;
  var Mq1 = (A, B) => Lq1(A, "name", {
    value: B,
    configurable: true
  });
  var $X4 = (A, B) => {
    for (var Q in B) {
      Lq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var wX4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of UX4(B)) {
        if (!EX4.call(A, G) && G !== Q) {
          Lq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = CX4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var qX4 = A => wX4(Lq1({}, "__esModule", {
    value: true
  }), A);
  var vA2 = {};
  $X4(vA2, {
    AlgorithmId: () => gA2,
    EndpointURLScheme: () => hA2,
    FieldPosition: () => uA2,
    HttpApiKeyAuthLocation: () => fA2,
    HttpAuthLocation: () => bA2,
    IniSectionType: () => mA2,
    RequestHandlerProtocol: () => dA2,
    SMITHY_CONTEXT_KEY: () => RX4,
    getDefaultClientConfiguration: () => MX4,
    resolveDefaultRuntimeConfig: () => OX4
  });
  cA2.exports = qX4(vA2);
  var bA2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(bA2 || {});
  var fA2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(fA2 || {});
  var hA2 = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(hA2 || {});
  var gA2 = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(gA2 || {});
  var NX4 = Mq1(A => {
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
  var LX4 = Mq1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var MX4 = Mq1(A => {
    return NX4(A);
  }, "getDefaultClientConfiguration");
  var OX4 = Mq1(A => {
    return LX4(A);
  }, "resolveDefaultRuntimeConfig");
  var uA2 = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(uA2 || {});
  var RX4 = "__smithy_context";
  var mA2 = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(mA2 || {});
  var dA2 = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(dA2 || {});
}
(uX8, BKA) => {
  var {
    defineProperty: JD1,
    getOwnPropertyDescriptor: pI9,
    getOwnPropertyNames: iI9
  } = Object;
  var nI9 = Object.prototype.hasOwnProperty;
  var XD1 = (A, B) => JD1(A, "name", {
    value: B,
    configurable: true
  });
  var aI9 = (A, B) => {
    for (var Q in B) {
      JD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var sI9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of iI9(B)) {
        if (!nI9.call(A, G) && G !== Q) {
          JD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = pI9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var rI9 = A => sI9(JD1({}, "__esModule", {
    value: true
  }), A);
  var nVA = {};
  aI9(nVA, {
    AlgorithmId: () => oVA,
    EndpointURLScheme: () => rVA,
    FieldPosition: () => tVA,
    HttpApiKeyAuthLocation: () => sVA,
    HttpAuthLocation: () => aVA,
    IniSectionType: () => eVA,
    RequestHandlerProtocol: () => AKA,
    SMITHY_CONTEXT_KEY: () => BW9,
    getDefaultClientConfiguration: () => eI9,
    resolveDefaultRuntimeConfig: () => AW9
  });
  BKA.exports = rI9(nVA);
  var aVA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(aVA || {});
  var sVA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(sVA || {});
  var rVA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(rVA || {});
  var oVA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(oVA || {});
  var oI9 = XD1(A => {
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
  var tI9 = XD1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var eI9 = XD1(A => {
    return oI9(A);
  }, "getDefaultClientConfiguration");
  var AW9 = XD1(A => {
    return tI9(A);
  }, "resolveDefaultRuntimeConfig");
  var tVA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(tVA || {});
  var BW9 = "__smithy_context";
  var eVA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(eVA || {});
  var AKA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(AKA || {});
}
(IC8, lxA) => {
  var {
    defineProperty: oU1,
    getOwnPropertyDescriptor: Yd9,
    getOwnPropertyNames: Id9
  } = Object;
  var Wd9 = Object.prototype.hasOwnProperty;
  var tU1 = (A, B) => oU1(A, "name", {
    value: B,
    configurable: true
  });
  var Jd9 = (A, B) => {
    for (var Q in B) {
      oU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Xd9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Id9(B)) {
        if (!Wd9.call(A, G) && G !== Q) {
          oU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Yd9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Fd9 = A => Xd9(oU1({}, "__esModule", {
    value: true
  }), A);
  var bxA = {};
  Jd9(bxA, {
    AlgorithmId: () => uxA,
    EndpointURLScheme: () => gxA,
    FieldPosition: () => mxA,
    HttpApiKeyAuthLocation: () => hxA,
    HttpAuthLocation: () => fxA,
    IniSectionType: () => dxA,
    RequestHandlerProtocol: () => cxA,
    SMITHY_CONTEXT_KEY: () => Dd9,
    getDefaultClientConfiguration: () => Hd9,
    resolveDefaultRuntimeConfig: () => zd9
  });
  lxA.exports = Fd9(bxA);
  var fxA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(fxA || {});
  var hxA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(hxA || {});
  var gxA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(gxA || {});
  var uxA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(uxA || {});
  var Vd9 = tU1(A => {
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
  var Kd9 = tU1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var Hd9 = tU1(A => {
    return Vd9(A);
  }, "getDefaultClientConfiguration");
  var zd9 = tU1(A => {
    return Kd9(A);
  }, "resolveDefaultRuntimeConfig");
  var mxA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(mxA || {});
  var Dd9 = "__smithy_context";
  var dxA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(dxA || {});
  var cxA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(cxA || {});
}
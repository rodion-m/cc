(qC8, vvA) => {
  var {
    defineProperty: ZE1,
    getOwnPropertyDescriptor: Il9,
    getOwnPropertyNames: Wl9
  } = Object;
  var Jl9 = Object.prototype.hasOwnProperty;
  var GE1 = (A, B) => ZE1(A, "name", {
    value: B,
    configurable: true
  });
  var Xl9 = (A, B) => {
    for (var Q in B) {
      ZE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Fl9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Wl9(B)) {
        if (!Jl9.call(A, G) && G !== Q) {
          ZE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Il9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Vl9 = A => Fl9(ZE1({}, "__esModule", {
    value: true
  }), A);
  var TvA = {};
  Xl9(TvA, {
    AlgorithmId: () => yvA,
    EndpointURLScheme: () => jvA,
    FieldPosition: () => kvA,
    HttpApiKeyAuthLocation: () => SvA,
    HttpAuthLocation: () => PvA,
    IniSectionType: () => _vA,
    RequestHandlerProtocol: () => xvA,
    SMITHY_CONTEXT_KEY: () => Cl9,
    getDefaultClientConfiguration: () => zl9,
    resolveDefaultRuntimeConfig: () => Dl9
  });
  vvA.exports = Vl9(TvA);
  var PvA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(PvA || {});
  var SvA = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(SvA || {});
  var jvA = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(jvA || {});
  var yvA = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(yvA || {});
  var Kl9 = GE1(A => {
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
  var Hl9 = GE1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var zl9 = GE1(A => {
    return Kl9(A);
  }, "getDefaultClientConfiguration");
  var Dl9 = GE1(A => {
    return Hl9(A);
  }, "resolveDefaultRuntimeConfig");
  var kvA = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(kvA || {});
  var Cl9 = "__smithy_context";
  var _vA = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(_vA || {});
  var xvA = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(xvA || {});
}
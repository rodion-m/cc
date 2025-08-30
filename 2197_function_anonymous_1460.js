(Gl8, Ax2) => {
  var {
    defineProperty: oT1,
    getOwnPropertyDescriptor: Y66,
    getOwnPropertyNames: I66
  } = Object;
  var W66 = Object.prototype.hasOwnProperty;
  var tT1 = (A, B) => oT1(A, "name", {
    value: B,
    configurable: true
  });
  var J66 = (A, B) => {
    for (var Q in B) {
      oT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var X66 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of I66(B)) {
        if (!W66.call(A, G) && G !== Q) {
          oT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Y66(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var F66 = A => X66(oT1({}, "__esModule", {
    value: true
  }), A);
  var i_2 = {};
  J66(i_2, {
    AlgorithmId: () => r_2,
    EndpointURLScheme: () => s_2,
    FieldPosition: () => o_2,
    HttpApiKeyAuthLocation: () => a_2,
    HttpAuthLocation: () => n_2,
    IniSectionType: () => t_2,
    RequestHandlerProtocol: () => e_2,
    SMITHY_CONTEXT_KEY: () => D66,
    getDefaultClientConfiguration: () => H66,
    resolveDefaultRuntimeConfig: () => z66
  });
  Ax2.exports = F66(i_2);
  var n_2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(n_2 || {});
  var a_2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(a_2 || {});
  var s_2 = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(s_2 || {});
  var r_2 = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(r_2 || {});
  var V66 = tT1(A => {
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
      _checksumAlgorithms: B,
      addChecksumAlgorithm(Q) {
        this._checksumAlgorithms.push(Q);
      },
      checksumAlgorithms() {
        return this._checksumAlgorithms;
      }
    };
  }, "getChecksumConfiguration");
  var K66 = tT1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var H66 = tT1(A => {
    return {
      ...V66(A)
    };
  }, "getDefaultClientConfiguration");
  var z66 = tT1(A => {
    return {
      ...K66(A)
    };
  }, "resolveDefaultRuntimeConfig");
  var o_2 = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(o_2 || {});
  var D66 = "__smithy_context";
  var t_2 = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(t_2 || {});
  var e_2 = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(e_2 || {});
}
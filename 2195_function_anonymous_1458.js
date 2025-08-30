(Ql8, f_2) => {
  var {
    defineProperty: aT1,
    getOwnPropertyDescriptor: v46,
    getOwnPropertyNames: b46
  } = Object;
  var f46 = Object.prototype.hasOwnProperty;
  var sT1 = (A, B) => aT1(A, "name", {
    value: B,
    configurable: true
  });
  var h46 = (A, B) => {
    for (var Q in B) {
      aT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var g46 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of b46(B)) {
        if (!f46.call(A, G) && G !== Q) {
          aT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = v46(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var u46 = A => g46(aT1({}, "__esModule", {
    value: true
  }), A);
  var S_2 = {};
  h46(S_2, {
    AlgorithmId: () => __2,
    EndpointURLScheme: () => k_2,
    FieldPosition: () => x_2,
    HttpApiKeyAuthLocation: () => y_2,
    HttpAuthLocation: () => j_2,
    IniSectionType: () => v_2,
    RequestHandlerProtocol: () => b_2,
    SMITHY_CONTEXT_KEY: () => p46,
    getDefaultClientConfiguration: () => c46,
    resolveDefaultRuntimeConfig: () => l46
  });
  f_2.exports = u46(S_2);
  var j_2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(j_2 || {});
  var y_2 = (A => {
    A.HEADER = "header";
    A.QUERY = "query";
    return A;
  })(y_2 || {});
  var k_2 = (A => {
    A.HTTP = "http";
    A.HTTPS = "https";
    return A;
  })(k_2 || {});
  var __2 = (A => {
    A.MD5 = "md5";
    A.CRC32 = "crc32";
    A.CRC32C = "crc32c";
    A.SHA1 = "sha1";
    A.SHA256 = "sha256";
    return A;
  })(__2 || {});
  var m46 = sT1(A => {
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
  var d46 = sT1(A => {
    let B = {};
    A.checksumAlgorithms().forEach(Q => {
      B[Q.algorithmId()] = Q.checksumConstructor();
    });
    return B;
  }, "resolveChecksumRuntimeConfig");
  var c46 = sT1(A => {
    return {
      ...m46(A)
    };
  }, "getDefaultClientConfiguration");
  var l46 = sT1(A => {
    return {
      ...d46(A)
    };
  }, "resolveDefaultRuntimeConfig");
  var x_2 = (A => {
    A[A.HEADER = 0] = "HEADER";
    A[A.TRAILER = 1] = "TRAILER";
    return A;
  })(x_2 || {});
  var p46 = "__smithy_context";
  var v_2 = (A => {
    A.PROFILE = "profile";
    A.SSO_SESSION = "sso-session";
    A.SERVICES = "services";
    return A;
  })(v_2 || {});
  var b_2 = (A => {
    A.HTTP_0_9 = "http/0.9";
    A.HTTP_1_0 = "http/1.0";
    A.TDS_8_0 = "tds/8.0";
    return A;
  })(b_2 || {});
}
U9 => {
  var HU6 = U9 && U9.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
    var G = Object.getOwnPropertyDescriptor(B, Q);
    if (!G || ("get" in G ? !B.__esModule : G.writable || G.configurable)) {
      G = {
        enumerable: true,
        get: function () {
          return B[Q];
        }
      };
    }
    Object.defineProperty(A, Z, G);
  } : function (A, B, Q, Z = Q) {
    A[Z] = B[Q];
  });
  var zU6 = U9 && U9.__exportStar || function (A, B) {
    for (var Q in A) {
      if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) {
        HU6(B, A, Q);
      }
    }
  };
  Object.defineProperty(U9, "__esModule", {
    value: true
  });
  U9.gcpResidencyCache = U9.METADATA_SERVER_DETECTION = U9.HEADERS = U9.HEADER_VALUE = U9.HEADER_NAME = U9.SECONDARY_HOST_ADDRESS = U9.HOST_ADDRESS = U9.BASE_PATH = undefined;
  U9.instance = wU6;
  U9.project = qU6;
  U9.universe = NU6;
  U9.bulk = LU6;
  U9.isAvailable = OU6;
  U9.resetIsAvailableCache = RU6;
  U9.getGCPResidency = CV0;
  U9.setGCPResidency = bi2;
  U9.requestTimeout = fi2;
  var zV0 = zw();
  var DU6 = Ui2();
  var CU6 = FV0();
  var UU6 = xi2();
  U9.BASE_PATH = "/computeMetadata/v1";
  U9.HOST_ADDRESS = "http://169.254.169.254";
  U9.SECONDARY_HOST_ADDRESS = "http://metadata.google.internal.";
  U9.HEADER_NAME = "Metadata-Flavor";
  U9.HEADER_VALUE = "Google";
  U9.HEADERS = Object.freeze({
    [U9.HEADER_NAME]: U9.HEADER_VALUE
  });
  var vi2 = UU6.log("gcp metadata");
  U9.METADATA_SERVER_DETECTION = Object.freeze({
    "assume-present": "don't try to ping the metadata server, but assume it's present",
    none: "don't try to ping the metadata server, but don't try to use it either",
    "bios-only": "treat the result of a BIOS probe as canonical (don't fall back to pinging)",
    "ping-only": "skip the BIOS probe, and go straight to pinging"
  });
  function DV0(A) {
    if (!A) {
      A = process.env.GCE_METADATA_IP || process.env.GCE_METADATA_HOST || U9.HOST_ADDRESS;
    }
    if (!/^https?:\/\//.test(A)) {
      A = `http://${A}`;
    }
    return new URL(U9.BASE_PATH, A).href;
  }
  function EU6(A) {
    Object.keys(A).forEach(B => {
      switch (B) {
        case "params":
        case "property":
        case "headers":
          break;
        case "qs":
          throw new Error("'qs' is not a valid configuration option. Please use 'params' instead.");
        default:
          throw new Error(`'${B}' is not a valid configuration option.`);
      }
    });
  }
  async function O31(A, B = {}, Q = 3, Z = false) {
    let G = "";
    let Y = {};
    let I = {};
    if (typeof A === "object") {
      let F = A;
      G = F.metadataKey;
      Y = F.params || Y;
      I = F.headers || I;
      Q = F.noResponseRetries || Q;
      Z = F.fastFail || Z;
    } else {
      G = A;
    }
    if (typeof B === "string") {
      G += `/${B}`;
    } else {
      EU6(B);
      if (B.property) {
        G += `/${B.property}`;
      }
      I = B.headers || I;
      Y = B.params || Y;
    }
    let W = Z ? $U6 : zV0.request;
    let J = {
      url: `${DV0()}/${G}`,
      headers: {
        ...U9.HEADERS,
        ...I
      },
      retryConfig: {
        noResponseRetries: Q
      },
      params: Y,
      responseType: "text",
      timeout: fi2()
    };
    vi2.info("instance request %j", J);
    let X = await W(J);
    vi2.info("instance metadata is %s", X.data);
    if (X.headers[U9.HEADER_NAME.toLowerCase()] !== U9.HEADER_VALUE) {
      throw new Error(`Invalid response from metadata service: incorrect ${U9.HEADER_NAME} header. Expected '${U9.HEADER_VALUE}', got ${X.headers[U9.HEADER_NAME.toLowerCase()] ? `'${X.headers[U9.HEADER_NAME.toLowerCase()]}'` : "no header"}`);
    }
    if (typeof X.data === "string") {
      try {
        return DU6.parse(X.data);
      } catch (F) {}
    }
    return X.data;
  }
  async function $U6(A) {
    var B;
    let Q = {
      ...A,
      url: (B = A.url) === null || B === undefined ? undefined : B.toString().replace(DV0(), DV0(U9.SECONDARY_HOST_ADDRESS))
    };
    let Z = false;
    let G = zV0.request(A).then(I => {
      Z = true;
      return I;
    }).catch(I => {
      if (Z) {
        return Y;
      } else {
        Z = true;
        throw I;
      }
    });
    let Y = zV0.request(Q).then(I => {
      Z = true;
      return I;
    }).catch(I => {
      if (Z) {
        return G;
      } else {
        Z = true;
        throw I;
      }
    });
    return Promise.race([G, Y]);
  }
  function wU6(A) {
    return O31("instance", A);
  }
  function qU6(A) {
    return O31("project", A);
  }
  function NU6(A) {
    return O31("universe", A);
  }
  async function LU6(A) {
    let B = {};
    await Promise.all(A.map(Q => {
      return (async () => {
        let Z = await O31(Q);
        let G = Q.metadataKey;
        B[G] = Z;
      })();
    }));
    return B;
  }
  function MU6() {
    if (process.env.DETECT_GCP_RETRIES) {
      return Number(process.env.DETECT_GCP_RETRIES);
    } else {
      return 0;
    }
  }
  var Wj1;
  async function OU6() {
    if (process.env.METADATA_SERVER_DETECTION) {
      let A = process.env.METADATA_SERVER_DETECTION.trim().toLocaleLowerCase();
      if (!(A in U9.METADATA_SERVER_DETECTION)) {
        throw new RangeError(`Unknown \`METADATA_SERVER_DETECTION\` env variable. Got \`${A}\`, but it should be \`${Object.keys(U9.METADATA_SERVER_DETECTION).join("`, `")}\`, or unset`);
      }
      switch (A) {
        case "assume-present":
          return true;
        case "none":
          return false;
        case "bios-only":
          return CV0();
        case "ping-only":
      }
    }
    try {
      if (Wj1 === undefined) {
        Wj1 = O31("instance", undefined, MU6(), !process.env.GCE_METADATA_IP && !process.env.GCE_METADATA_HOST);
      }
      await Wj1;
      return true;
    } catch (A) {
      let B = A;
      if (process.env.DEBUG_AUTH) {
        console.info(B);
      }
      if (B.type === "request-timeout") {
        return false;
      }
      if (B.response && B.response.status === 404) {
        return false;
      } else {
        if ((!B.response || B.response.status !== 404) && (!B.code || !["EHOSTDOWN", "EHOSTUNREACH", "ENETUNREACH", "ENOENT", "ENOTFOUND", "ECONNREFUSED"].includes(B.code))) {
          let Q = "UNKNOWN";
          if (B.code) {
            Q = B.code;
          }
          process.emitWarning(`received unexpected error = ${B.message} code = ${Q}`, "MetadataLookupWarning");
        }
        return false;
      }
    }
  }
  function RU6() {
    Wj1 = undefined;
  }
  U9.gcpResidencyCache = null;
  function CV0() {
    if (U9.gcpResidencyCache === null) {
      bi2();
    }
    return U9.gcpResidencyCache;
  }
  function bi2(A = null) {
    U9.gcpResidencyCache = A !== null ? A : CU6.detectGCPResidency();
  }
  function fi2() {
    if (CV0()) {
      return 0;
    } else {
      return 3000;
    }
  }
  zU6(FV0(), U9);
}
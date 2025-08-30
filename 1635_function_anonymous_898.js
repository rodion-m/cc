(xH8, yMA) => {
  var {
    defineProperty: XU1,
    getOwnPropertyDescriptor: IT9,
    getOwnPropertyNames: WT9
  } = Object;
  var JT9 = Object.prototype.hasOwnProperty;
  var rY = (A, B) => XU1(A, "name", {
    value: B,
    configurable: true
  });
  var XT9 = (A, B) => {
    for (var Q in B) {
      XU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var FT9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of WT9(B)) {
        if (!JT9.call(A, G) && G !== Q) {
          XU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = IT9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var VT9 = A => FT9(XU1({}, "__esModule", {
    value: true
  }), A);
  var NMA = {};
  XT9(NMA, {
    DEFAULT_MAX_RETRIES: () => RMA,
    DEFAULT_TIMEOUT: () => OMA,
    ENV_CMDS_AUTH_TOKEN: () => J10,
    ENV_CMDS_FULL_URI: () => WU1,
    ENV_CMDS_RELATIVE_URI: () => JU1,
    Endpoint: () => TMA,
    fromContainerMetadata: () => DT9,
    fromInstanceMetadata: () => bT9,
    getInstanceMetadataEndpoint: () => SMA,
    httpRequest: () => $n,
    providerConfigFromInit: () => X10
  });
  yMA.exports = VT9(NMA);
  var KT9 = X1("url");
  var _N = nB();
  var HT9 = X1("buffer");
  var zT9 = X1("http");
  function $n(A) {
    return new Promise((B, Q) => {
      let Z = zT9.request({
        method: "GET",
        ...A,
        hostname: A.hostname?.replace(/^\[(.+)\]$/, "$1")
      });
      Z.on("error", G => {
        Q(Object.assign(new _N.ProviderError("Unable to connect to instance metadata service"), G));
        Z.destroy();
      });
      Z.on("timeout", () => {
        Q(new _N.ProviderError("TimeoutError from instance metadata service"));
        Z.destroy();
      });
      Z.on("response", G => {
        let {
          statusCode: Y = 400
        } = G;
        if (Y < 200 || Y >= 300) {
          Q(Object.assign(new _N.ProviderError("Error response received from instance metadata service"), {
            statusCode: Y
          }));
          Z.destroy();
        }
        let I = [];
        G.on("data", W => {
          I.push(W);
        });
        G.on("end", () => {
          B(HT9.Buffer.concat(I));
          Z.destroy();
        });
      });
      Z.end();
    });
  }
  rY($n, "httpRequest");
  var LMA = rY(A => Boolean(A) && typeof A === "object" && typeof A.AccessKeyId === "string" && typeof A.SecretAccessKey === "string" && typeof A.Token === "string" && typeof A.Expiration === "string", "isImdsCredentials");
  var MMA = rY(A => ({
    accessKeyId: A.AccessKeyId,
    secretAccessKey: A.SecretAccessKey,
    sessionToken: A.Token,
    expiration: new Date(A.Expiration),
    ...(A.AccountId && {
      accountId: A.AccountId
    })
  }), "fromImdsCredentials");
  var OMA = 1000;
  var RMA = 0;
  var X10 = rY(({
    maxRetries: A = RMA,
    timeout: B = OMA
  }) => ({
    maxRetries: A,
    timeout: B
  }), "providerConfigFromInit");
  var W10 = rY((A, B) => {
    let Q = A();
    for (let Z = 0; Z < B; Z++) {
      Q = Q.catch(A);
    }
    return Q;
  }, "retry");
  var WU1 = "AWS_CONTAINER_CREDENTIALS_FULL_URI";
  var JU1 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI";
  var J10 = "AWS_CONTAINER_AUTHORIZATION_TOKEN";
  var DT9 = rY((A = {}) => {
    let {
      timeout: B,
      maxRetries: Q
    } = X10(A);
    return () => W10(async () => {
      let Z = await wT9({
        logger: A.logger
      });
      let G = JSON.parse(await CT9(B, Z));
      if (!LMA(G)) {
        throw new _N.CredentialsProviderError("Invalid response received from instance metadata service.", {
          logger: A.logger
        });
      }
      return MMA(G);
    }, Q);
  }, "fromContainerMetadata");
  var CT9 = rY(async (A, B) => {
    if (process.env[J10]) {
      B.headers = {
        ...B.headers,
        Authorization: process.env[J10]
      };
    }
    return (await $n({
      ...B,
      timeout: A
    })).toString();
  }, "requestFromEcsImds");
  var UT9 = "169.254.170.2";
  var ET9 = {
    localhost: true,
    "127.0.0.1": true
  };
  var $T9 = {
    "http:": true,
    "https:": true
  };
  var wT9 = rY(async ({
    logger: A
  }) => {
    if (process.env[JU1]) {
      return {
        hostname: UT9,
        path: process.env[JU1]
      };
    }
    if (process.env[WU1]) {
      let B = KT9.parse(process.env[WU1]);
      if (!B.hostname || !(B.hostname in ET9)) {
        throw new _N.CredentialsProviderError(`${B.hostname} is not a valid container metadata service hostname`, {
          tryNextLink: false,
          logger: A
        });
      }
      if (!B.protocol || !(B.protocol in $T9)) {
        throw new _N.CredentialsProviderError(`${B.protocol} is not a valid container metadata service protocol`, {
          tryNextLink: false,
          logger: A
        });
      }
      return {
        ...B,
        port: B.port ? parseInt(B.port, 10) : undefined
      };
    }
    throw new _N.CredentialsProviderError(`The container metadata credential provider cannot be used unless the ${JU1} or ${WU1} environment variable is set`, {
      tryNextLink: false,
      logger: A
    });
  }, "getCmdsUri");
  var qT9 = class A extends _N.CredentialsProviderError {
    constructor(B, Q = true) {
      super(B, Q);
      this.tryNextLink = Q;
      this.name = "InstanceMetadataV1FallbackError";
      Object.setPrototypeOf(this, A.prototype);
    }
    static {
      rY(this, "InstanceMetadataV1FallbackError");
    }
  };
  var F10 = IZ();
  var NT9 = wG();
  var TMA = (A => {
    A.IPv4 = "http://169.254.169.254";
    A.IPv6 = "http://[fd00:ec2::254]";
    return A;
  })(TMA || {});
  var LT9 = "AWS_EC2_METADATA_SERVICE_ENDPOINT";
  var MT9 = "ec2_metadata_service_endpoint";
  var OT9 = {
    environmentVariableSelector: A => A[LT9],
    configFileSelector: A => A[MT9],
    default: undefined
  };
  var PMA = (A => {
    A.IPv4 = "IPv4";
    A.IPv6 = "IPv6";
    return A;
  })(PMA || {});
  var RT9 = "AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE";
  var TT9 = "ec2_metadata_service_endpoint_mode";
  var PT9 = {
    environmentVariableSelector: A => A[RT9],
    configFileSelector: A => A[TT9],
    default: "IPv4"
  };
  var SMA = rY(async () => NT9.parseUrl((await ST9()) || (await jT9())), "getInstanceMetadataEndpoint");
  var ST9 = rY(async () => F10.loadConfig(OT9)(), "getFromEndpointConfig");
  var jT9 = rY(async () => {
    let A = await F10.loadConfig(PT9)();
    switch (A) {
      case "IPv4":
        return "http://169.254.169.254";
      case "IPv6":
        return "http://[fd00:ec2::254]";
      default:
        throw new Error(`Unsupported endpoint mode: ${A}. Select from ${Object.values(PMA)}`);
    }
  }, "getFromEndpointModeConfig");
  var yT9 = 300;
  var kT9 = 300;
  var _T9 = "https://docs.aws.amazon.com/sdkref/latest/guide/feature-static-credentials.html";
  var $MA = rY((A, B) => {
    let Q = yT9 + Math.floor(Math.random() * kT9);
    let Z = new Date(Date.now() + Q * 1000);
    B.warn(`Attempting credential expiration extension due to a credential service availability issue. A refresh of these credentials will be attempted after ${new Date(Z)}.
For more information, please visit: ${_T9}`);
    let G = A.originalExpiration ?? A.expiration;
    return {
      ...A,
      ...(G ? {
        originalExpiration: G
      } : {}),
      expiration: Z
    };
  }, "getExtendedInstanceMetadataCredentials");
  var xT9 = rY((A, B = {}) => {
    let Q = B?.logger || console;
    let Z;
    return async () => {
      let G;
      try {
        G = await A();
        if (G.expiration && G.expiration.getTime() < Date.now()) {
          G = $MA(G, Q);
        }
      } catch (Y) {
        if (Z) {
          Q.warn("Credential renew failed: ", Y);
          G = $MA(Z, Q);
        } else {
          throw Y;
        }
      }
      Z = G;
      return G;
    };
  }, "staticStabilityProvider");
  var jMA = "/latest/meta-data/iam/security-credentials/";
  var vT9 = "/latest/api/token";
  var I10 = "AWS_EC2_METADATA_V1_DISABLED";
  var wMA = "ec2_metadata_v1_disabled";
  var qMA = "x-aws-ec2-metadata-token";
  var bT9 = rY((A = {}) => xT9(fT9(A), {
    logger: A.logger
  }), "fromInstanceMetadata");
  var fT9 = rY((A = {}) => {
    let B = false;
    let {
      logger: Q,
      profile: Z
    } = A;
    let {
      timeout: G,
      maxRetries: Y
    } = X10(A);
    let I = rY(async (W, J) => {
      if (B || J.headers?.[qMA] == null) {
        let V = false;
        let K = false;
        let H = await F10.loadConfig({
          environmentVariableSelector: z => {
            let D = z[I10];
            K = !!D && D !== "false";
            if (D === undefined) {
              throw new _N.CredentialsProviderError(`${I10} not set in env, checking config file next.`, {
                logger: A.logger
              });
            }
            return K;
          },
          configFileSelector: z => {
            let D = z[wMA];
            V = !!D && D !== "false";
            return V;
          },
          default: false
        }, {
          profile: Z
        })();
        if (A.ec2MetadataV1Disabled || H) {
          let z = [];
          if (A.ec2MetadataV1Disabled) {
            z.push("credential provider initialization (runtime option ec2MetadataV1Disabled)");
          }
          if (V) {
            z.push(`config file profile (${wMA})`);
          }
          if (K) {
            z.push(`process environment variable (${I10})`);
          }
          throw new qT9(`AWS EC2 Metadata v1 fallback has been blocked by AWS SDK configuration in the following: [${z.join(", ")}].`);
        }
      }
      let F = (await W10(async () => {
        let V;
        try {
          V = await gT9(J);
        } catch (K) {
          if (K.statusCode === 401) {
            B = false;
          }
          throw K;
        }
        return V;
      }, W)).trim();
      return W10(async () => {
        let V;
        try {
          V = await uT9(F, J, A);
        } catch (K) {
          if (K.statusCode === 401) {
            B = false;
          }
          throw K;
        }
        return V;
      }, W);
    }, "getCredentials");
    return async () => {
      let W = await SMA();
      if (B) {
        Q?.debug("AWS SDK Instance Metadata", "using v1 fallback (no token fetch)");
        return I(Y, {
          ...W,
          timeout: G
        });
      } else {
        let J;
        try {
          J = (await hT9({
            ...W,
            timeout: G
          })).toString();
        } catch (X) {
          if (X?.statusCode === 400) {
            throw Object.assign(X, {
              message: "EC2 Metadata token request returned error"
            });
          } else if (X.message === "TimeoutError" || [403, 404, 405].includes(X.statusCode)) {
            B = true;
          }
          Q?.debug("AWS SDK Instance Metadata", "using v1 fallback (initial)");
          return I(Y, {
            ...W,
            timeout: G
          });
        }
        return I(Y, {
          ...W,
          headers: {
            [qMA]: J
          },
          timeout: G
        });
      }
    };
  }, "getInstanceMetadataProvider");
  var hT9 = rY(async A => $n({
    ...A,
    path: vT9,
    method: "PUT",
    headers: {
      "x-aws-ec2-metadata-token-ttl-seconds": "21600"
    }
  }), "getMetadataToken");
  var gT9 = rY(async A => (await $n({
    ...A,
    path: jMA
  })).toString(), "getProfile");
  var uT9 = rY(async (A, B, Q) => {
    let Z = JSON.parse((await $n({
      ...B,
      path: jMA + A
    })).toString());
    if (!LMA(Z)) {
      throw new _N.CredentialsProviderError("Invalid response received from instance metadata service.", {
        logger: Q.logger
      });
    }
    return MMA(Z);
  }, "getCredentialsFromProfile");
}
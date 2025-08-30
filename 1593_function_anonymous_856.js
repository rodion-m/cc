(jK8, rwA) => {
  var {
    defineProperty: bC1,
    getOwnPropertyDescriptor: iw9,
    getOwnPropertyNames: nw9
  } = Object;
  var aw9 = Object.prototype.hasOwnProperty;
  var x$ = (A, B) => bC1(A, "name", {
    value: B,
    configurable: true
  });
  var sw9 = (A, B) => {
    for (var Q in B) {
      bC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var rw9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of nw9(B)) {
        if (!aw9.call(A, G) && G !== Q) {
          bC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = iw9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var ow9 = A => rw9(bC1({}, "__esModule", {
    value: true
  }), A);
  var dwA = {};
  sw9(dwA, {
    CONFIG_USE_DUALSTACK_ENDPOINT: () => lwA,
    CONFIG_USE_FIPS_ENDPOINT: () => iwA,
    DEFAULT_USE_DUALSTACK_ENDPOINT: () => tw9,
    DEFAULT_USE_FIPS_ENDPOINT: () => Aq9,
    ENV_USE_DUALSTACK_ENDPOINT: () => cwA,
    ENV_USE_FIPS_ENDPOINT: () => pwA,
    NODE_REGION_CONFIG_FILE_OPTIONS: () => Iq9,
    NODE_REGION_CONFIG_OPTIONS: () => Yq9,
    NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS: () => ew9,
    NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS: () => Bq9,
    REGION_ENV_NAME: () => nwA,
    REGION_INI_NAME: () => awA,
    getRegionInfo: () => Vq9,
    resolveCustomEndpointsConfig: () => Qq9,
    resolveEndpointsConfig: () => Gq9,
    resolveRegionConfig: () => Wq9
  });
  rwA.exports = ow9(dwA);
  var oy = gwA();
  var cwA = "AWS_USE_DUALSTACK_ENDPOINT";
  var lwA = "use_dualstack_endpoint";
  var tw9 = false;
  var ew9 = {
    environmentVariableSelector: A => oy.booleanSelector(A, cwA, oy.SelectorType.ENV),
    configFileSelector: A => oy.booleanSelector(A, lwA, oy.SelectorType.CONFIG),
    default: false
  };
  var pwA = "AWS_USE_FIPS_ENDPOINT";
  var iwA = "use_fips_endpoint";
  var Aq9 = false;
  var Bq9 = {
    environmentVariableSelector: A => oy.booleanSelector(A, pwA, oy.SelectorType.ENV),
    configFileSelector: A => oy.booleanSelector(A, iwA, oy.SelectorType.CONFIG),
    default: false
  };
  var vC1 = D8();
  var Qq9 = x$(A => {
    let {
      tls: B,
      endpoint: Q,
      urlParser: Z,
      useDualstackEndpoint: G
    } = A;
    return Object.assign(A, {
      tls: B ?? true,
      endpoint: vC1.normalizeProvider(typeof Q === "string" ? Z(Q) : Q),
      isCustomEndpoint: true,
      useDualstackEndpoint: vC1.normalizeProvider(G ?? false)
    });
  }, "resolveCustomEndpointsConfig");
  var Zq9 = x$(async A => {
    let {
      tls: B = true
    } = A;
    let Q = await A.region();
    if (!new RegExp(/^([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9])$/).test(Q)) {
      throw new Error("Invalid region in client config");
    }
    let G = await A.useDualstackEndpoint();
    let Y = await A.useFipsEndpoint();
    let {
      hostname: I
    } = (await A.regionInfoProvider(Q, {
      useDualstackEndpoint: G,
      useFipsEndpoint: Y
    })) ?? {};
    if (!I) {
      throw new Error("Cannot resolve hostname from client config");
    }
    return A.urlParser(`${B ? "https:" : "http:"}//${I}`);
  }, "getEndpointFromRegion");
  var Gq9 = x$(A => {
    let B = vC1.normalizeProvider(A.useDualstackEndpoint ?? false);
    let {
      endpoint: Q,
      useFipsEndpoint: Z,
      urlParser: G,
      tls: Y
    } = A;
    return Object.assign(A, {
      tls: Y ?? true,
      endpoint: Q ? vC1.normalizeProvider(typeof Q === "string" ? G(Q) : Q) : () => Zq9({
        ...A,
        useDualstackEndpoint: B,
        useFipsEndpoint: Z
      }),
      isCustomEndpoint: !!Q,
      useDualstackEndpoint: B
    });
  }, "resolveEndpointsConfig");
  var nwA = "AWS_REGION";
  var awA = "region";
  var Yq9 = {
    environmentVariableSelector: A => A[nwA],
    configFileSelector: A => A[awA],
    default: () => {
      throw new Error("Region is missing");
    }
  };
  var Iq9 = {
    preferredFile: "credentials"
  };
  var swA = x$(A => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion");
  var uwA = x$(A => swA(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion");
  var Wq9 = x$(A => {
    let {
      region: B,
      useFipsEndpoint: Q
    } = A;
    if (!B) {
      throw new Error("Region is missing");
    }
    return Object.assign(A, {
      region: async () => {
        if (typeof B === "string") {
          return uwA(B);
        }
        let Z = await B();
        return uwA(Z);
      },
      useFipsEndpoint: async () => {
        let Z = typeof B === "string" ? B : await B();
        if (swA(Z)) {
          return true;
        }
        if (typeof Q !== "function") {
          return Promise.resolve(!!Q);
        } else {
          return Q();
        }
      }
    });
  }, "resolveRegionConfig");
  var mwA = x$((A = [], {
    useFipsEndpoint: B,
    useDualstackEndpoint: Q
  }) => A.find(({
    tags: Z
  }) => B === Z.includes("fips") && Q === Z.includes("dualstack"))?.hostname, "getHostnameFromVariants");
  var Jq9 = x$((A, {
    regionHostname: B,
    partitionHostname: Q
  }) => B ? B : Q ? Q.replace("{region}", A) : undefined, "getResolvedHostname");
  var Xq9 = x$((A, {
    partitionHash: B
  }) => Object.keys(B || {}).find(Q => B[Q].regions.includes(A)) ?? "aws", "getResolvedPartition");
  var Fq9 = x$((A, {
    signingRegion: B,
    regionRegex: Q,
    useFipsEndpoint: Z
  }) => {
    if (B) {
      return B;
    } else if (Z) {
      let G = Q.replace("\\\\", "\\").replace(/^\^/g, "\\.").replace(/\$$/g, "\\.");
      let Y = A.match(G);
      if (Y) {
        return Y[0].slice(1, -1);
      }
    }
  }, "getResolvedSigningRegion");
  var Vq9 = x$((A, {
    useFipsEndpoint: B = false,
    useDualstackEndpoint: Q = false,
    signingService: Z,
    regionHash: G,
    partitionHash: Y
  }) => {
    let I = Xq9(A, {
      partitionHash: Y
    });
    let W = A in G ? A : Y[I]?.endpoint ?? A;
    let J = {
      useFipsEndpoint: B,
      useDualstackEndpoint: Q
    };
    let X = mwA(G[W]?.variants, J);
    let F = mwA(Y[I]?.variants, J);
    let V = Jq9(W, {
      regionHostname: X,
      partitionHostname: F
    });
    if (V === undefined) {
      throw new Error(`Endpoint resolution failed for: ${{
        resolvedRegion: W,
        useFipsEndpoint: B,
        useDualstackEndpoint: Q
      }}`);
    }
    let K = Fq9(V, {
      signingRegion: G[W]?.signingRegion,
      regionRegex: Y[I].regionRegex,
      useFipsEndpoint: B
    });
    return {
      partition: I,
      signingService: Z,
      hostname: V,
      ...(K && {
        signingRegion: K
      }),
      ...(G[W]?.signingService && {
        signingService: G[W].signingService
      })
    };
  }, "getRegionInfo");
}
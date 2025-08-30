sqA => {
  Object.defineProperty(sqA, "__esModule", {
    value: true
  });
  sqA.getEndpointUrlConfig = undefined;
  var iqA = W7();
  var nqA = "AWS_ENDPOINT_URL";
  var aqA = "endpoint_url";
  var nN9 = A => ({
    environmentVariableSelector: B => {
      let Q = A.split(" ").map(Y => Y.toUpperCase());
      let Z = B[[nqA, ...Q].join("_")];
      if (Z) {
        return Z;
      }
      let G = B[nqA];
      if (G) {
        return G;
      }
      return;
    },
    configFileSelector: (B, Q) => {
      if (Q && B.services) {
        let G = Q[["services", B.services].join(iqA.CONFIG_PREFIX_SEPARATOR)];
        if (G) {
          let Y = A.split(" ").map(W => W.toLowerCase());
          let I = G[[Y.join("_"), aqA].join(iqA.CONFIG_PREFIX_SEPARATOR)];
          if (I) {
            return I;
          }
        }
      }
      let Z = B[aqA];
      if (Z) {
        return Z;
      }
      return;
    },
    default: undefined
  });
  sqA.getEndpointUrlConfig = nN9;
}
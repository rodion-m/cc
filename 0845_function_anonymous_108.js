uf0 => {
  Object.defineProperty(uf0, "__esModule", {
    value: true
  });
  uf0._resolveDeltasResponse = undefined;
  var gf0 = bj();
  var E5Q = 2;
  function $5Q(A, B) {
    let Q = gf0._typedJsonParse(B, "checksum", "DeltasEvaluationResponse");
    if (!Q) {
      return {
        hadBadDeltaChecksum: true
      };
    }
    let Z = w5Q(A, Q);
    let G = q5Q(Z);
    let Y = gf0._DJB2Object({
      feature_gates: G.feature_gates,
      dynamic_configs: G.dynamic_configs,
      layer_configs: G.layer_configs
    }, E5Q);
    if (Y !== Q.checksumV2) {
      return {
        hadBadDeltaChecksum: true,
        badChecksum: Y,
        badMergedConfigs: G,
        badFullResponse: Q.deltas_full_response
      };
    }
    return JSON.stringify(G);
  }
  uf0._resolveDeltasResponse = $5Q;
  function w5Q(A, B) {
    return Object.assign(Object.assign(Object.assign({}, A), B), {
      feature_gates: Object.assign(Object.assign({}, A.feature_gates), B.feature_gates),
      layer_configs: Object.assign(Object.assign({}, A.layer_configs), B.layer_configs),
      dynamic_configs: Object.assign(Object.assign({}, A.dynamic_configs), B.dynamic_configs)
    });
  }
  function q5Q(A) {
    let B = A;
    vd1(A.deleted_gates, B.feature_gates);
    delete B.deleted_gates;
    vd1(A.deleted_configs, B.dynamic_configs);
    delete B.deleted_configs;
    vd1(A.deleted_layers, B.layer_configs);
    delete B.deleted_layers;
    return B;
  }
  function vd1(A, B) {
    if (A !== null && A !== undefined) {
      A.forEach(Q => {
        delete B[Q];
      });
    }
  }
}
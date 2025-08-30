constructor(A, B) {
    let Q = t1.lengthBytesUTF8(B);
    let Z = t1._malloc(Q + 1);
    t1.stringToUTF8(B, Z, Q + 1);
    let G = t1._ts_query_new(A[0], Z, Q, fB, fB + ZQ);
    if (!G) {
      let C = t1.getValue(fB + ZQ, "i32");
      let w = t1.getValue(fB, "i32");
      let L = t1.UTF8ToString(Z, w).length;
      let N = B.slice(L, L + 100).split(`
`)[0];
      let T = N.match(fN6)?.[0] ?? "";
      t1._free(Z);
      switch (C) {
        case Lw.Syntax:
          throw new i31(Lw.Syntax, {
            suffix: `${L}: '${N}'...`
          }, L, 0);
        case Lw.NodeName:
          throw new i31(C, {
            word: T
          }, L, T.length);
        case Lw.FieldName:
          throw new i31(C, {
            word: T
          }, L, T.length);
        case Lw.CaptureName:
          throw new i31(C, {
            word: T
          }, L, T.length);
        case Lw.PatternStructure:
          throw new i31(C, {
            suffix: `${L}: '${N}'...`
          }, L, 0);
      }
    }
    let Y = t1._ts_query_string_count(G);
    let I = t1._ts_query_capture_count(G);
    let W = t1._ts_query_pattern_count(G);
    let J = new Array(I);
    let X = new Array(W);
    let F = new Array(Y);
    for (let C = 0; C < I; C++) {
      let w = t1._ts_query_capture_name_for_id(G, C, fB);
      let L = t1.getValue(fB, "i32");
      J[C] = t1.UTF8ToString(w, L);
    }
    for (let C = 0; C < W; C++) {
      let w = new Array(I);
      for (let L = 0; L < I; L++) {
        let N = t1._ts_query_capture_quantifier_for_id(G, C, L);
        w[L] = N;
      }
      X[C] = w;
    }
    for (let C = 0; C < Y; C++) {
      let w = t1._ts_query_string_value_for_id(G, C, fB);
      let L = t1.getValue(fB, "i32");
      F[C] = t1.UTF8ToString(w, L);
    }
    let V = new Array(W);
    let K = new Array(W);
    let H = new Array(W);
    let z = new Array(W);
    let D = new Array(W);
    for (let C = 0; C < W; C++) {
      let w = t1._ts_query_predicates_for_pattern(G, C, fB);
      let L = t1.getValue(fB, "i32");
      z[C] = [];
      D[C] = [];
      let N = new Array();
      let T = w;
      for (let M = 0; M < L; M++) {
        let P = t1.getValue(T, "i32");
        T += ZQ;
        let _ = t1.getValue(T, "i32");
        T += ZQ;
        Co2(C, P, _, J, F, N, D, z, V, K, H);
      }
      Object.freeze(D[C]);
      Object.freeze(z[C]);
      Object.freeze(V[C]);
      Object.freeze(K[C]);
      Object.freeze(H[C]);
    }
    t1._free(Z);
    this[0] = G;
    this.captureNames = J;
    this.captureQuantifiers = X;
    this.textPredicates = D;
    this.predicates = z;
    this.setProperties = V;
    this.assertedProperties = K;
    this.refutedProperties = H;
    this.exceededMatchLimit = false;
  }
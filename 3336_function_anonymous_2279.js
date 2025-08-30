A => {
    A = P0.isArray(A) ? A : [A];
    let {
      length: B
    } = A;
    let Q;
    let Z;
    let G = {};
    for (let Y = 0; Y < B; Y++) {
      Q = A[Y];
      let I;
      Z = Q;
      if (!M9Q(Q)) {
        Z = rm1[(I = String(Q)).toLowerCase()];
        if (Z === undefined) {
          throw new c2(`Unknown adapter '${I}'`);
        }
      }
      if (Z) {
        break;
      }
      G[I || "#" + Y] = Z;
    }
    if (!Z) {
      let Y = Object.entries(G).map(([W, J]) => `adapter ${W} ${J === false ? "is not supported by the environment" : "is not available in the build"}`);
      let I = B ? Y.length > 1 ? `since :
${Y.map(zv0).join(`
`)}` : " " + zv0(Y[0]) : "as no adapter specified";
      throw new c2("There is no suitable adapter to dispatch the request " + I, "ERR_NOT_SUPPORT");
    }
    return Z;
  }
class Oi extends h4 {
  _parse(A) {
    let {
      ctx: B
    } = this._processInputParams(A);
    let Q = this._def.options;
    function Z(G) {
      for (let I of G) {
        if (I.result.status === "valid") {
          return I.result;
        }
      }
      for (let I of G) {
        if (I.result.status === "dirty") {
          B.common.issues.push(...I.ctx.common.issues);
          return I.result;
        }
      }
      let Y = G.map(I => new PK(I.ctx.common.issues));
      h2(B, {
        code: aA.invalid_union,
        unionErrors: Y
      });
      return tQ;
    }
    if (B.common.async) {
      return Promise.all(Q.map(async G => {
        let Y = {
          ...B,
          common: {
            ...B.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await G._parseAsync({
            data: B.data,
            path: B.path,
            parent: Y
          }),
          ctx: Y
        };
      })).then(Z);
    } else {
      let G = undefined;
      let Y = [];
      for (let W of Q) {
        let J = {
          ...B,
          common: {
            ...B.common,
            issues: []
          },
          parent: null
        };
        let X = W._parseSync({
          data: B.data,
          path: B.path,
          parent: J
        });
        if (X.status === "valid") {
          return X;
        } else if (X.status === "dirty" && !G) {
          G = {
            result: X,
            ctx: J
          };
        }
        if (J.common.issues.length) {
          Y.push(J.common.issues);
        }
      }
      if (G) {
        B.common.issues.push(...G.ctx.common.issues);
        return G.result;
      }
      let I = Y.map(W => new PK(W));
      h2(B, {
        code: aA.invalid_union,
        unionErrors: I
      });
      return tQ;
    }
  }
  get options() {
    return this._def.options;
  }
}
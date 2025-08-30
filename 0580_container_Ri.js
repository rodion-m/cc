class Ri extends h4 {
  _parse(A) {
    let {
      status: B,
      ctx: Q
    } = this._processInputParams(A);
    let Z = (G, Y) => {
      if (zz1(G) || zz1(Y)) {
        return tQ;
      }
      let I = vr1(G.value, Y.value);
      if (!I.valid) {
        h2(Q, {
          code: aA.invalid_intersection_types
        });
        return tQ;
      }
      if (Dz1(G) || Dz1(Y)) {
        B.dirty();
      }
      return {
        status: B.value,
        value: I.data
      };
    };
    if (Q.common.async) {
      return Promise.all([this._def.left._parseAsync({
        data: Q.data,
        path: Q.path,
        parent: Q
      }), this._def.right._parseAsync({
        data: Q.data,
        path: Q.path,
        parent: Q
      })]).then(([G, Y]) => Z(G, Y));
    } else {
      return Z(this._def.left._parseSync({
        data: Q.data,
        path: Q.path,
        parent: Q
      }), this._def.right._parseSync({
        data: Q.data,
        path: Q.path,
        parent: Q
      }));
    }
  }
}
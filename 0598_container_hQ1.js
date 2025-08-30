class hQ1 extends h4 {
  _parse(A) {
    let {
      status: B,
      ctx: Q
    } = this._processInputParams(A);
    if (Q.common.async) {
      return (async () => {
        let G = await this._def.in._parseAsync({
          data: Q.data,
          path: Q.path,
          parent: Q
        });
        if (G.status === "aborted") {
          return tQ;
        }
        if (G.status === "dirty") {
          B.dirty();
          return Ah(G.value);
        } else {
          return this._def.out._parseAsync({
            data: G.value,
            path: Q.path,
            parent: Q
          });
        }
      })();
    } else {
      let Z = this._def.in._parseSync({
        data: Q.data,
        path: Q.path,
        parent: Q
      });
      if (Z.status === "aborted") {
        return tQ;
      }
      if (Z.status === "dirty") {
        B.dirty();
        return {
          status: "dirty",
          value: Z.value
        };
      } else {
        return this._def.out._parseSync({
          data: Z.value,
          path: Q.path,
          parent: Q
        });
      }
    }
  }
  static create(A, B) {
    return new hQ1({
      in: A,
      out: B,
      typeName: eA.ZodPipeline
    });
  }
}
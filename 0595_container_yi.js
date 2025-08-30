class yi extends h4 {
  _parse(A) {
    let {
      ctx: B
    } = this._processInputParams(A);
    let Q = {
      ...B,
      common: {
        ...B.common,
        issues: []
      }
    };
    let Z = this._def.innerType._parse({
      data: Q.data,
      path: Q.path,
      parent: {
        ...Q
      }
    });
    if ($i(Z)) {
      return Z.then(G => {
        return {
          status: "valid",
          value: G.status === "valid" ? G.value : this._def.catchValue({
            get error() {
              return new PK(Q.common.issues);
            },
            input: Q.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: Z.status === "valid" ? Z.value : this._def.catchValue({
          get error() {
            return new PK(Q.common.issues);
          },
          input: Q.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
}
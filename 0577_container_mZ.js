class mZ extends h4 {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null) {
      return this._cached;
    }
    let A = this._def.shape();
    let B = J6.objectKeys(A);
    this._cached = {
      shape: A,
      keys: B
    };
    return this._cached;
  }
  _parse(A) {
    if (this._getType(A) !== U2.object) {
      let J = this._getOrReturnCtx(A);
      h2(J, {
        code: aA.invalid_type,
        expected: U2.object,
        received: J.parsedType
      });
      return tQ;
    }
    let {
      status: Q,
      ctx: Z
    } = this._processInputParams(A);
    let {
      shape: G,
      keys: Y
    } = this._getCached();
    let I = [];
    if (!(this._def.catchall instanceof CN) || this._def.unknownKeys !== "strip") {
      for (let J in Z.data) {
        if (!Y.includes(J)) {
          I.push(J);
        }
      }
    }
    let W = [];
    for (let J of Y) {
      let X = G[J];
      let F = Z.data[J];
      W.push({
        key: {
          status: "valid",
          value: J
        },
        value: X._parse(new w$(Z, F, Z.path, J)),
        alwaysSet: J in Z.data
      });
    }
    if (this._def.catchall instanceof CN) {
      let J = this._def.unknownKeys;
      if (J === "passthrough") {
        for (let X of I) {
          W.push({
            key: {
              status: "valid",
              value: X
            },
            value: {
              status: "valid",
              value: Z.data[X]
            }
          });
        }
      } else if (J === "strict") {
        if (I.length > 0) {
          h2(Z, {
            code: aA.unrecognized_keys,
            keys: I
          });
          Q.dirty();
        }
      } else if (J === "strip") ;else {
        throw new Error("Internal ZodObject error: invalid unknownKeys value.");
      }
    } else {
      let J = this._def.catchall;
      for (let X of I) {
        let F = Z.data[X];
        W.push({
          key: {
            status: "valid",
            value: X
          },
          value: J._parse(new w$(Z, F, Z.path, X)),
          alwaysSet: X in Z.data
        });
      }
    }
    if (Z.common.async) {
      return Promise.resolve().then(async () => {
        let J = [];
        for (let X of W) {
          let F = await X.key;
          let V = await X.value;
          J.push({
            key: F,
            value: V,
            alwaysSet: X.alwaysSet
          });
        }
        return J;
      }).then(J => {
        return TJ.mergeObjectSync(Q, J);
      });
    } else {
      return TJ.mergeObjectSync(Q, W);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(A) {
    BQ.errToObj;
    return new mZ({
      ...this._def,
      unknownKeys: "strict",
      ...(A !== undefined ? {
        errorMap: (B, Q) => {
          let Z = this._def.errorMap?.(B, Q).message ?? Q.defaultError;
          if (B.code === "unrecognized_keys") {
            return {
              message: BQ.errToObj(A).message ?? Z
            };
          }
          return {
            message: Z
          };
        }
      } : {})
    });
  }
  strip() {
    return new mZ({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new mZ({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  extend(A) {
    return new mZ({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...A
      })
    });
  }
  merge(A) {
    return new mZ({
      unknownKeys: A._def.unknownKeys,
      catchall: A._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...A._def.shape()
      }),
      typeName: eA.ZodObject
    });
  }
  setKey(A, B) {
    return this.augment({
      [A]: B
    });
  }
  catchall(A) {
    return new mZ({
      ...this._def,
      catchall: A
    });
  }
  pick(A) {
    let B = {};
    for (let Q of J6.objectKeys(A)) {
      if (A[Q] && this.shape[Q]) {
        B[Q] = this.shape[Q];
      }
    }
    return new mZ({
      ...this._def,
      shape: () => B
    });
  }
  omit(A) {
    let B = {};
    for (let Q of J6.objectKeys(this.shape)) {
      if (!A[Q]) {
        B[Q] = this.shape[Q];
      }
    }
    return new mZ({
      ...this._def,
      shape: () => B
    });
  }
  deepPartial() {
    return wi(this);
  }
  partial(A) {
    let B = {};
    for (let Q of J6.objectKeys(this.shape)) {
      let Z = this.shape[Q];
      if (A && !A[Q]) {
        B[Q] = Z;
      } else {
        B[Q] = Z.optional();
      }
    }
    return new mZ({
      ...this._def,
      shape: () => B
    });
  }
  required(A) {
    let B = {};
    for (let Q of J6.objectKeys(this.shape)) {
      if (A && !A[Q]) {
        B[Q] = this.shape[Q];
      } else {
        let G = this.shape[Q];
        while (G instanceof Wz) {
          G = G._def.innerType;
        }
        B[Q] = G;
      }
    }
    return new mZ({
      ...this._def,
      shape: () => B
    });
  }
  keyof() {
    return DXA(J6.objectKeys(this.shape));
  }
}
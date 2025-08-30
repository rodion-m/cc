class q$ extends h4 {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    if (this._def.schema._def.typeName === eA.ZodEffects) {
      return this._def.schema.sourceType();
    } else {
      return this._def.schema;
    }
  }
  _parse(A) {
    let {
      status: B,
      ctx: Q
    } = this._processInputParams(A);
    let Z = this._def.effect || null;
    let G = {
      addIssue: Y => {
        h2(Q, Y);
        if (Y.fatal) {
          B.abort();
        } else {
          B.dirty();
        }
      },
      get path() {
        return Q.path;
      }
    };
    G.addIssue = G.addIssue.bind(G);
    if (Z.type === "preprocess") {
      let Y = Z.transform(Q.data, G);
      if (Q.common.async) {
        return Promise.resolve(Y).then(async I => {
          if (B.value === "aborted") {
            return tQ;
          }
          let W = await this._def.schema._parseAsync({
            data: I,
            path: Q.path,
            parent: Q
          });
          if (W.status === "aborted") {
            return tQ;
          }
          if (W.status === "dirty") {
            return Ah(W.value);
          }
          if (B.value === "dirty") {
            return Ah(W.value);
          }
          return W;
        });
      } else {
        if (B.value === "aborted") {
          return tQ;
        }
        let I = this._def.schema._parseSync({
          data: Y,
          path: Q.path,
          parent: Q
        });
        if (I.status === "aborted") {
          return tQ;
        }
        if (I.status === "dirty") {
          return Ah(I.value);
        }
        if (B.value === "dirty") {
          return Ah(I.value);
        }
        return I;
      }
    }
    if (Z.type === "refinement") {
      let Y = I => {
        let W = Z.refinement(I, G);
        if (Q.common.async) {
          return Promise.resolve(W);
        }
        if (W instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return I;
      };
      if (Q.common.async === false) {
        let I = this._def.schema._parseSync({
          data: Q.data,
          path: Q.path,
          parent: Q
        });
        if (I.status === "aborted") {
          return tQ;
        }
        if (I.status === "dirty") {
          B.dirty();
        }
        Y(I.value);
        return {
          status: B.value,
          value: I.value
        };
      } else {
        return this._def.schema._parseAsync({
          data: Q.data,
          path: Q.path,
          parent: Q
        }).then(I => {
          if (I.status === "aborted") {
            return tQ;
          }
          if (I.status === "dirty") {
            B.dirty();
          }
          return Y(I.value).then(() => {
            return {
              status: B.value,
              value: I.value
            };
          });
        });
      }
    }
    if (Z.type === "transform") {
      if (Q.common.async === false) {
        let Y = this._def.schema._parseSync({
          data: Q.data,
          path: Q.path,
          parent: Q
        });
        if (!Ry(Y)) {
          return tQ;
        }
        let I = Z.transform(Y.value, G);
        if (I instanceof Promise) {
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return {
          status: B.value,
          value: I
        };
      } else {
        return this._def.schema._parseAsync({
          data: Q.data,
          path: Q.path,
          parent: Q
        }).then(Y => {
          if (!Ry(Y)) {
            return tQ;
          }
          return Promise.resolve(Z.transform(Y.value, G)).then(I => ({
            status: B.value,
            value: I
          }));
        });
      }
    }
    J6.assertNever(Z);
  }
}
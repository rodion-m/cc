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
_parse(A) {
    if (this._def.coerce) {
      A.data = String(A.data);
    }
    if (this._getType(A) !== U2.string) {
      let G = this._getOrReturnCtx(A);
      h2(G, {
        code: aA.invalid_type,
        expected: U2.string,
        received: G.parsedType
      });
      return tQ;
    }
    let Q = new TJ();
    let Z = undefined;
    for (let G of this._def.checks) {
      if (G.kind === "min") {
        if (A.data.length < G.value) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.too_small,
            minimum: G.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "max") {
        if (A.data.length > G.value) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.too_big,
            maximum: G.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "length") {
        let Y = A.data.length > G.value;
        let I = A.data.length < G.value;
        if (Y || I) {
          Z = this._getOrReturnCtx(A, Z);
          if (Y) {
            h2(Z, {
              code: aA.too_big,
              maximum: G.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: G.message
            });
          } else if (I) {
            h2(Z, {
              code: aA.too_small,
              minimum: G.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: G.message
            });
          }
          Q.dirty();
        }
      } else if (G.kind === "email") {
        if (!bZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "email",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "emoji") {
        if (!xr1) {
          xr1 = new RegExp(fZ9, "u");
        }
        if (!xr1.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "emoji",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "uuid") {
        if (!kZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "uuid",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "nanoid") {
        if (!_Z9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "nanoid",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "cuid") {
        if (!SZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "cuid",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "cuid2") {
        if (!jZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "cuid2",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "ulid") {
        if (!yZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "ulid",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "url") {
        try {
          new URL(A.data);
        } catch {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "url",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "regex") {
        G.regex.lastIndex = 0;
        if (!G.regex.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "regex",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "trim") {
        A.data = A.data.trim();
      } else if (G.kind === "includes") {
        if (!A.data.includes(G.value, G.position)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.invalid_string,
            validation: {
              includes: G.value,
              position: G.position
            },
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "toLowerCase") {
        A.data = A.data.toLowerCase();
      } else if (G.kind === "toUpperCase") {
        A.data = A.data.toUpperCase();
      } else if (G.kind === "startsWith") {
        if (!A.data.startsWith(G.value)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.invalid_string,
            validation: {
              startsWith: G.value
            },
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "endsWith") {
        if (!A.data.endsWith(G.value)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.invalid_string,
            validation: {
              endsWith: G.value
            },
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "datetime") {
        if (!zXA(G).test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.invalid_string,
            validation: "datetime",
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "date") {
        if (!lZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.invalid_string,
            validation: "date",
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "time") {
        if (!pZ9(G).test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            code: aA.invalid_string,
            validation: "time",
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "duration") {
        if (!vZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "duration",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "ip") {
        if (!iZ9(A.data, G.version)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "ip",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "jwt") {
        if (!nZ9(A.data, G.alg)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "jwt",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "cidr") {
        if (!aZ9(A.data, G.version)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "cidr",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "base64") {
        if (!dZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "base64",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else if (G.kind === "base64url") {
        if (!cZ9.test(A.data)) {
          Z = this._getOrReturnCtx(A, Z);
          h2(Z, {
            validation: "base64url",
            code: aA.invalid_string,
            message: G.message
          });
          Q.dirty();
        }
      } else {
        J6.assertNever(G);
      }
    }
    return {
      status: Q.value,
      value: A.data
    };
  }
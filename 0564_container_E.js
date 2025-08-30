class E$ extends h4 {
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
  _regex(A, B, Q) {
    return this.refinement(Z => A.test(Z), {
      validation: B,
      code: aA.invalid_string,
      ...BQ.errToObj(Q)
    });
  }
  _addCheck(A) {
    return new E$({
      ...this._def,
      checks: [...this._def.checks, A]
    });
  }
  email(A) {
    return this._addCheck({
      kind: "email",
      ...BQ.errToObj(A)
    });
  }
  url(A) {
    return this._addCheck({
      kind: "url",
      ...BQ.errToObj(A)
    });
  }
  emoji(A) {
    return this._addCheck({
      kind: "emoji",
      ...BQ.errToObj(A)
    });
  }
  uuid(A) {
    return this._addCheck({
      kind: "uuid",
      ...BQ.errToObj(A)
    });
  }
  nanoid(A) {
    return this._addCheck({
      kind: "nanoid",
      ...BQ.errToObj(A)
    });
  }
  cuid(A) {
    return this._addCheck({
      kind: "cuid",
      ...BQ.errToObj(A)
    });
  }
  cuid2(A) {
    return this._addCheck({
      kind: "cuid2",
      ...BQ.errToObj(A)
    });
  }
  ulid(A) {
    return this._addCheck({
      kind: "ulid",
      ...BQ.errToObj(A)
    });
  }
  base64(A) {
    return this._addCheck({
      kind: "base64",
      ...BQ.errToObj(A)
    });
  }
  base64url(A) {
    return this._addCheck({
      kind: "base64url",
      ...BQ.errToObj(A)
    });
  }
  jwt(A) {
    return this._addCheck({
      kind: "jwt",
      ...BQ.errToObj(A)
    });
  }
  ip(A) {
    return this._addCheck({
      kind: "ip",
      ...BQ.errToObj(A)
    });
  }
  cidr(A) {
    return this._addCheck({
      kind: "cidr",
      ...BQ.errToObj(A)
    });
  }
  datetime(A) {
    if (typeof A === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: A
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof A?.precision === "undefined" ? null : A?.precision,
      offset: A?.offset ?? false,
      local: A?.local ?? false,
      ...BQ.errToObj(A?.message)
    });
  }
  date(A) {
    return this._addCheck({
      kind: "date",
      message: A
    });
  }
  time(A) {
    if (typeof A === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: A
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof A?.precision === "undefined" ? null : A?.precision,
      ...BQ.errToObj(A?.message)
    });
  }
  duration(A) {
    return this._addCheck({
      kind: "duration",
      ...BQ.errToObj(A)
    });
  }
  regex(A, B) {
    return this._addCheck({
      kind: "regex",
      regex: A,
      ...BQ.errToObj(B)
    });
  }
  includes(A, B) {
    return this._addCheck({
      kind: "includes",
      value: A,
      position: B?.position,
      ...BQ.errToObj(B?.message)
    });
  }
  startsWith(A, B) {
    return this._addCheck({
      kind: "startsWith",
      value: A,
      ...BQ.errToObj(B)
    });
  }
  endsWith(A, B) {
    return this._addCheck({
      kind: "endsWith",
      value: A,
      ...BQ.errToObj(B)
    });
  }
  min(A, B) {
    return this._addCheck({
      kind: "min",
      value: A,
      ...BQ.errToObj(B)
    });
  }
  max(A, B) {
    return this._addCheck({
      kind: "max",
      value: A,
      ...BQ.errToObj(B)
    });
  }
  length(A, B) {
    return this._addCheck({
      kind: "length",
      value: A,
      ...BQ.errToObj(B)
    });
  }
  nonempty(A) {
    return this.min(1, BQ.errToObj(A));
  }
  trim() {
    return new E$({
      ...this._def,
      checks: [...this._def.checks, {
        kind: "trim"
      }]
    });
  }
  toLowerCase() {
    return new E$({
      ...this._def,
      checks: [...this._def.checks, {
        kind: "toLowerCase"
      }]
    });
  }
  toUpperCase() {
    return new E$({
      ...this._def,
      checks: [...this._def.checks, {
        kind: "toUpperCase"
      }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find(A => A.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find(A => A.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find(A => A.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find(A => A.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find(A => A.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find(A => A.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find(A => A.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find(A => A.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find(A => A.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find(A => A.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find(A => A.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find(A => A.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find(A => A.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find(A => A.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find(A => A.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find(A => A.kind === "base64url");
  }
  get minLength() {
    let A = null;
    for (let B of this._def.checks) {
      if (B.kind === "min") {
        if (A === null || B.value > A) {
          A = B.value;
        }
      }
    }
    return A;
  }
  get maxLength() {
    let A = null;
    for (let B of this._def.checks) {
      if (B.kind === "max") {
        if (A === null || B.value < A) {
          A = B.value;
        }
      }
    }
    return A;
  }
}
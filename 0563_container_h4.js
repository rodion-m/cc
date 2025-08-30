class h4 {
  get description() {
    return this._def.description;
  }
  _getType(A) {
    return DN(A.data);
  }
  _getOrReturnCtx(A, B) {
    return B || {
      common: A.parent.common,
      data: A.data,
      parsedType: DN(A.data),
      schemaErrorMap: this._def.errorMap,
      path: A.path,
      parent: A.parent
    };
  }
  _processInputParams(A) {
    return {
      status: new TJ(),
      ctx: {
        common: A.parent.common,
        data: A.data,
        parsedType: DN(A.data),
        schemaErrorMap: this._def.errorMap,
        path: A.path,
        parent: A.parent
      }
    };
  }
  _parseSync(A) {
    let B = this._parse(A);
    if ($i(B)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return B;
  }
  _parseAsync(A) {
    let B = this._parse(A);
    return Promise.resolve(B);
  }
  parse(A, B) {
    let Q = this.safeParse(A, B);
    if (Q.success) {
      return Q.data;
    }
    throw Q.error;
  }
  safeParse(A, B) {
    let Q = {
      common: {
        issues: [],
        async: B?.async ?? false,
        contextualErrorMap: B?.errorMap
      },
      path: B?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: A,
      parsedType: DN(A)
    };
    let Z = this._parseSync({
      data: A,
      path: Q.path,
      parent: Q
    });
    return FXA(Q, Z);
  }
  "~validate"(A) {
    let B = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: A,
      parsedType: DN(A)
    };
    if (!this["~standard"].async) {
      try {
        let Q = this._parseSync({
          data: A,
          path: [],
          parent: B
        });
        if (Ry(Q)) {
          return {
            value: Q.value
          };
        } else {
          return {
            issues: B.common.issues
          };
        }
      } catch (Q) {
        if (Q?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        B.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({
      data: A,
      path: [],
      parent: B
    }).then(Q => Ry(Q) ? {
      value: Q.value
    } : {
      issues: B.common.issues
    });
  }
  async parseAsync(A, B) {
    let Q = await this.safeParseAsync(A, B);
    if (Q.success) {
      return Q.data;
    }
    throw Q.error;
  }
  async safeParseAsync(A, B) {
    let Q = {
      common: {
        issues: [],
        contextualErrorMap: B?.errorMap,
        async: true
      },
      path: B?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: A,
      parsedType: DN(A)
    };
    let Z = this._parse({
      data: A,
      path: Q.path,
      parent: Q
    });
    let G = await ($i(Z) ? Z : Promise.resolve(Z));
    return FXA(Q, G);
  }
  refine(A, B) {
    let Q = Z => {
      if (typeof B === "string" || typeof B === "undefined") {
        return {
          message: B
        };
      } else if (typeof B === "function") {
        return B(Z);
      } else {
        return B;
      }
    };
    return this._refinement((Z, G) => {
      let Y = A(Z);
      let I = () => G.addIssue({
        code: aA.custom,
        ...Q(Z)
      });
      if (typeof Promise !== "undefined" && Y instanceof Promise) {
        return Y.then(W => {
          if (!W) {
            I();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!Y) {
        I();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(A, B) {
    return this._refinement((Q, Z) => {
      if (!A(Q)) {
        Z.addIssue(typeof B === "function" ? B(Q, Z) : B);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(A) {
    return new q$({
      schema: this,
      typeName: eA.ZodEffects,
      effect: {
        type: "refinement",
        refinement: A
      }
    });
  }
  superRefine(A) {
    return this._refinement(A);
  }
  constructor(A) {
    this.spa = this.safeParseAsync;
    this._def = A;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: B => this["~validate"](B)
    };
  }
  optional() {
    return Wz.create(this, this._def);
  }
  nullable() {
    return yR.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return $$.create(this);
  }
  promise() {
    return Gh.create(this, this._def);
  }
  or(A) {
    return Oi.create([this, A], this._def);
  }
  and(A) {
    return Ri.create(this, A, this._def);
  }
  transform(A) {
    return new q$({
      ...X4(this._def),
      schema: this,
      typeName: eA.ZodEffects,
      effect: {
        type: "transform",
        transform: A
      }
    });
  }
  default(A) {
    let B = typeof A === "function" ? A : () => A;
    return new ji({
      ...X4(this._def),
      innerType: this,
      defaultValue: B,
      typeName: eA.ZodDefault
    });
  }
  brand() {
    return new Uz1({
      typeName: eA.ZodBranded,
      type: this,
      ...X4(this._def)
    });
  }
  catch(A) {
    let B = typeof A === "function" ? A : () => A;
    return new yi({
      ...X4(this._def),
      innerType: this,
      catchValue: B,
      typeName: eA.ZodCatch
    });
  }
  describe(A) {
    return new this.constructor({
      ...this._def,
      description: A
    });
  }
  pipe(A) {
    return hQ1.create(this, A);
  }
  readonly() {
    return ki.create(this);
  }
  isOptional() {
    return this.safeParse(undefined).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
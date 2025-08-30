class qi extends h4 {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(A) {
    let {
      ctx: B
    } = this._processInputParams(A);
    if (B.parsedType !== U2.function) {
      h2(B, {
        code: aA.invalid_type,
        expected: U2.function,
        received: B.parsedType
      });
      return tQ;
    }
    function Q(I, W) {
      return kQ1({
        data: I,
        path: B.path,
        errorMaps: [B.common.contextualErrorMap, B.schemaErrorMap, Ei(), SR].filter(J => J),
        issueData: {
          code: aA.invalid_arguments,
          argumentsError: W
        }
      });
    }
    function Z(I, W) {
      return kQ1({
        data: I,
        path: B.path,
        errorMaps: [B.common.contextualErrorMap, B.schemaErrorMap, Ei(), SR].filter(J => J),
        issueData: {
          code: aA.invalid_return_type,
          returnTypeError: W
        }
      });
    }
    let G = {
      errorMap: B.common.contextualErrorMap
    };
    let Y = B.data;
    if (this._def.returns instanceof Gh) {
      let I = this;
      return dX(async function (...W) {
        let J = new PK([]);
        let X = await I._def.args.parseAsync(W, G).catch(K => {
          J.addIssue(Q(W, K));
          throw J;
        });
        let F = await Reflect.apply(Y, this, X);
        return await I._def.returns._def.type.parseAsync(F, G).catch(K => {
          J.addIssue(Z(F, K));
          throw J;
        });
      });
    } else {
      let I = this;
      return dX(function (...W) {
        let J = I._def.args.safeParse(W, G);
        if (!J.success) {
          throw new PK([Q(W, J.error)]);
        }
        let X = Reflect.apply(Y, this, J.data);
        let F = I._def.returns.safeParse(X, G);
        if (!F.success) {
          throw new PK([Z(X, F.error)]);
        }
        return F.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...A) {
    return new qi({
      ...this._def,
      args: UN.create(A).rest(Ty.create())
    });
  }
  returns(A) {
    return new qi({
      ...this._def,
      returns: A
    });
  }
  implement(A) {
    return this.parse(A);
  }
  strictImplement(A) {
    return this.parse(A);
  }
  static create(A, B, Q) {
    return new qi({
      args: A ? A : UN.create([]).rest(Ty.create()),
      returns: B || Ty.create(),
      typeName: eA.ZodFunction,
      ...X4(Q)
    });
  }
}
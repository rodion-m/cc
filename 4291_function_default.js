default(A) {
    let B = typeof A === "function" ? A : () => A;
    return new ji({
      ...X4(this._def),
      innerType: this,
      defaultValue: B,
      typeName: eA.ZodDefault
    });
  }
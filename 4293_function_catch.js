catch(A) {
    let B = typeof A === "function" ? A : () => A;
    return new yi({
      ...X4(this._def),
      innerType: this,
      catchValue: B,
      typeName: eA.ZodCatch
    });
  }
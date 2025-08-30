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
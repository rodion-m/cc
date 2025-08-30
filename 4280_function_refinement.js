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
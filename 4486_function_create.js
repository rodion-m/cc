static create(A, B, Q) {
    return new qi({
      args: A ? A : UN.create([]).rest(Ty.create()),
      returns: B || Ty.create(),
      typeName: eA.ZodFunction,
      ...X4(Q)
    });
  }
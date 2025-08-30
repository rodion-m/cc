static create(A, B, Q) {
    if (B instanceof h4) {
      return new vQ1({
        keyType: A,
        valueType: B,
        typeName: eA.ZodRecord,
        ...X4(Q)
      });
    }
    return new vQ1({
      keyType: E$.create(),
      valueType: A,
      typeName: eA.ZodRecord,
      ...X4(B)
    });
  }
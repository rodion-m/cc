static create(A, B, Q) {
    let Z = new Map();
    for (let G of B) {
      let Y = jR(G.shape[A]);
      if (!Y.length) {
        throw new Error(`A discriminator value for key \`${A}\` could not be extracted from all schema options`);
      }
      for (let I of Y) {
        if (Z.has(I)) {
          throw new Error(`Discriminator property ${String(A)} has duplicate value ${String(I)}`);
        }
        Z.set(I, G);
      }
    }
    return new Cz1({
      typeName: eA.ZodDiscriminatedUnion,
      discriminator: A,
      options: B,
      optionsMap: Z,
      ...X4(Q)
    });
  }
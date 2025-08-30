class Cz1 extends h4 {
  _parse(A) {
    let {
      ctx: B
    } = this._processInputParams(A);
    if (B.parsedType !== U2.object) {
      h2(B, {
        code: aA.invalid_type,
        expected: U2.object,
        received: B.parsedType
      });
      return tQ;
    }
    let Q = this.discriminator;
    let Z = B.data[Q];
    let G = this.optionsMap.get(Z);
    if (!G) {
      h2(B, {
        code: aA.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [Q]
      });
      return tQ;
    }
    if (B.common.async) {
      return G._parseAsync({
        data: B.data,
        path: B.path,
        parent: B
      });
    } else {
      return G._parseSync({
        data: B.data,
        path: B.path,
        parent: B
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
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
}
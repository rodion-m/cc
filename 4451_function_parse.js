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
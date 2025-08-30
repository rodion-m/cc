class UN extends h4 {
  _parse(A) {
    let {
      status: B,
      ctx: Q
    } = this._processInputParams(A);
    if (Q.parsedType !== U2.array) {
      h2(Q, {
        code: aA.invalid_type,
        expected: U2.array,
        received: Q.parsedType
      });
      return tQ;
    }
    if (Q.data.length < this._def.items.length) {
      h2(Q, {
        code: aA.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return tQ;
    }
    if (!this._def.rest && Q.data.length > this._def.items.length) {
      h2(Q, {
        code: aA.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      B.dirty();
    }
    let G = [...Q.data].map((Y, I) => {
      let W = this._def.items[I] || this._def.rest;
      if (!W) {
        return null;
      }
      return W._parse(new w$(Q, Y, Q.path, I));
    }).filter(Y => !!Y);
    if (Q.common.async) {
      return Promise.all(G).then(Y => {
        return TJ.mergeArray(B, Y);
      });
    } else {
      return TJ.mergeArray(B, G);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(A) {
    return new UN({
      ...this._def,
      rest: A
    });
  }
}
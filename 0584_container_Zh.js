class Zh extends h4 {
  _parse(A) {
    let {
      status: B,
      ctx: Q
    } = this._processInputParams(A);
    if (Q.parsedType !== U2.set) {
      h2(Q, {
        code: aA.invalid_type,
        expected: U2.set,
        received: Q.parsedType
      });
      return tQ;
    }
    let Z = this._def;
    if (Z.minSize !== null) {
      if (Q.data.size < Z.minSize.value) {
        h2(Q, {
          code: aA.too_small,
          minimum: Z.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: Z.minSize.message
        });
        B.dirty();
      }
    }
    if (Z.maxSize !== null) {
      if (Q.data.size > Z.maxSize.value) {
        h2(Q, {
          code: aA.too_big,
          maximum: Z.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: Z.maxSize.message
        });
        B.dirty();
      }
    }
    let G = this._def.valueType;
    function Y(W) {
      let J = new Set();
      for (let X of W) {
        if (X.status === "aborted") {
          return tQ;
        }
        if (X.status === "dirty") {
          B.dirty();
        }
        J.add(X.value);
      }
      return {
        status: B.value,
        value: J
      };
    }
    let I = [...Q.data.values()].map((W, J) => G._parse(new w$(Q, W, Q.path, J)));
    if (Q.common.async) {
      return Promise.all(I).then(W => Y(W));
    } else {
      return Y(I);
    }
  }
  min(A, B) {
    return new Zh({
      ...this._def,
      minSize: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }
  max(A, B) {
    return new Zh({
      ...this._def,
      maxSize: {
        value: A,
        message: BQ.toString(B)
      }
    });
  }
  size(A, B) {
    return this.min(A, B).max(A, B);
  }
  nonempty(A) {
    return this.min(1, A);
  }
}
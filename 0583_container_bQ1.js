class bQ1 extends h4 {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(A) {
    let {
      status: B,
      ctx: Q
    } = this._processInputParams(A);
    if (Q.parsedType !== U2.map) {
      h2(Q, {
        code: aA.invalid_type,
        expected: U2.map,
        received: Q.parsedType
      });
      return tQ;
    }
    let Z = this._def.keyType;
    let G = this._def.valueType;
    let Y = [...Q.data.entries()].map(([I, W], J) => {
      return {
        key: Z._parse(new w$(Q, I, Q.path, [J, "key"])),
        value: G._parse(new w$(Q, W, Q.path, [J, "value"]))
      };
    });
    if (Q.common.async) {
      let I = new Map();
      return Promise.resolve().then(async () => {
        for (let W of Y) {
          let J = await W.key;
          let X = await W.value;
          if (J.status === "aborted" || X.status === "aborted") {
            return tQ;
          }
          if (J.status === "dirty" || X.status === "dirty") {
            B.dirty();
          }
          I.set(J.value, X.value);
        }
        return {
          status: B.value,
          value: I
        };
      });
    } else {
      let I = new Map();
      for (let W of Y) {
        let {
          key: J,
          value: X
        } = W;
        if (J.status === "aborted" || X.status === "aborted") {
          return tQ;
        }
        if (J.status === "dirty" || X.status === "dirty") {
          B.dirty();
        }
        I.set(J.value, X.value);
      }
      return {
        status: B.value,
        value: I
      };
    }
  }
}
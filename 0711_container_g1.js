class $g1 {
  constructor({
    getFn: A = i9.getFn,
    fieldNormWeight: B = i9.fieldNormWeight
  } = {}) {
    this.norm = IR5(B, 3);
    this.getFn = A;
    this.isCreated = false;
    this.setIndexRecords();
  }
  setSources(A = []) {
    this.docs = A;
  }
  setIndexRecords(A = []) {
    this.records = A;
  }
  setKeys(A = []) {
    this.keys = A;
    this._keysMap = {};
    A.forEach((B, Q) => {
      this._keysMap[B.id] = Q;
    });
  }
  create() {
    if (this.isCreated || !this.docs.length) {
      return;
    }
    this.isCreated = true;
    if (UO(this.docs[0])) {
      this.docs.forEach((A, B) => {
        this._addString(A, B);
      });
    } else {
      this.docs.forEach((A, B) => {
        this._addObject(A, B);
      });
    }
    this.norm.clear();
  }
  add(A) {
    let B = this.size();
    if (UO(A)) {
      this._addString(A, B);
    } else {
      this._addObject(A, B);
    }
  }
  removeAt(A) {
    this.records.splice(A, 1);
    for (let B = A, Q = this.size(); B < Q; B += 1) {
      this.records[B].i -= 1;
    }
  }
  getValueForItemAtKeyId(A, B) {
    return A[this._keysMap[B]];
  }
  size() {
    return this.records.length;
  }
  _addString(A, B) {
    if (!ED(A) || PT0(A)) {
      return;
    }
    let Q = {
      v: A,
      i: B,
      n: this.norm.get(A)
    };
    this.records.push(Q);
  }
  _addObject(A, B) {
    let Q = {
      i: B,
      $: {}
    };
    this.keys.forEach((Z, G) => {
      let Y = Z.getFn ? Z.getFn(A) : this.getFn(A, Z.path);
      if (!ED(Y)) {
        return;
      }
      if (vS(Y)) {
        let I = [];
        let W = [{
          nestedArrIndex: -1,
          value: Y
        }];
        while (W.length) {
          let {
            nestedArrIndex: J,
            value: X
          } = W.pop();
          if (!ED(X)) {
            continue;
          }
          if (UO(X) && !PT0(X)) {
            let F = {
              v: X,
              i: J,
              n: this.norm.get(X)
            };
            I.push(F);
          } else if (vS(X)) {
            X.forEach((F, V) => {
              W.push({
                nestedArrIndex: V,
                value: F
              });
            });
          }
        }
        Q.$[G] = I;
      } else if (UO(Y) && !PT0(Y)) {
        let I = {
          v: Y,
          n: this.norm.get(Y)
        };
        Q.$[G] = I;
      }
    });
    this.records.push(Q);
  }
  toJSON() {
    return {
      keys: this.keys,
      records: this.records
    };
  }
}
CD6 => {
  var pF0 = lF0();
  CD6.implementation = class A {
    constructor(B, Q, {
      doNotStripQMark: Z = false
    }) {
      let G = Q[0];
      this._list = [];
      this._url = null;
      if (!Z && typeof G === "string" && G[0] === "?") {
        G = G.slice(1);
      }
      if (Array.isArray(G)) {
        for (let Y of G) {
          if (Y.length !== 2) {
            throw new TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element does not contain exactly two elements.");
          }
          this._list.push([Y[0], Y[1]]);
        }
      } else if (typeof G === "object" && Object.getPrototypeOf(G) === null) {
        for (let Y of Object.keys(G)) {
          let I = G[Y];
          this._list.push([Y, I]);
        }
      } else {
        this._list = pF0.parseUrlencodedString(G);
      }
    }
    _updateSteps() {
      if (this._url !== null) {
        let B = pF0.serializeUrlencoded(this._list);
        if (B === "") {
          B = null;
        }
        this._url._url.query = B;
      }
    }
    get size() {
      return this._list.length;
    }
    append(B, Q) {
      this._list.push([B, Q]);
      this._updateSteps();
    }
    delete(B, Q) {
      let Z = 0;
      while (Z < this._list.length) {
        if (this._list[Z][0] === B && (Q === undefined || this._list[Z][1] === Q)) {
          this._list.splice(Z, 1);
        } else {
          Z++;
        }
      }
      this._updateSteps();
    }
    get(B) {
      for (let Q of this._list) {
        if (Q[0] === B) {
          return Q[1];
        }
      }
      return null;
    }
    getAll(B) {
      let Q = [];
      for (let Z of this._list) {
        if (Z[0] === B) {
          Q.push(Z[1]);
        }
      }
      return Q;
    }
    has(B, Q) {
      for (let Z of this._list) {
        if (Z[0] === B && (Q === undefined || Z[1] === Q)) {
          return true;
        }
      }
      return false;
    }
    set(B, Q) {
      let Z = false;
      let G = 0;
      while (G < this._list.length) {
        if (this._list[G][0] === B) {
          if (Z) {
            this._list.splice(G, 1);
          } else {
            Z = true;
            this._list[G][1] = Q;
            G++;
          }
        } else {
          G++;
        }
      }
      if (!Z) {
        this._list.push([B, Q]);
      }
      this._updateSteps();
    }
    sort() {
      this._list.sort((B, Q) => {
        if (B[0] < Q[0]) {
          return -1;
        }
        if (B[0] > Q[0]) {
          return 1;
        }
        return 0;
      });
      this._updateSteps();
    }
    [Symbol.iterator]() {
      return this._list[Symbol.iterator]();
    }
    toString() {
      return pF0.serializeUrlencoded(this._list);
    }
  };
}
class T$B {
    constructor() {
      this.map = new Set();
    }
    get size() {
      return this.map.size;
    }
    getForSubchannelAddress(A) {
      for (let B of this.map) {
        if (R$B(B.key, A)) {
          return B.value;
        }
      }
      return;
    }
    deleteMissing(A) {
      let B = [];
      for (let Q of this.map) {
        let Z = false;
        for (let G of A) {
          if (lG1(G, Q.key)) {
            Z = true;
          }
        }
        if (!Z) {
          B.push(Q.value);
          this.map.delete(Q);
        }
      }
      return B;
    }
    get(A) {
      for (let B of this.map) {
        if (lG1(A, B.key)) {
          return B.value;
        }
      }
      return;
    }
    set(A, B) {
      for (let Q of this.map) {
        if (lG1(A, Q.key)) {
          Q.value = B;
          return;
        }
      }
      this.map.add({
        key: A,
        value: B
      });
    }
    delete(A) {
      for (let B of this.map) {
        if (lG1(A, B.key)) {
          this.map.delete(B);
          return;
        }
      }
    }
    has(A) {
      for (let B of this.map) {
        if (lG1(A, B.key)) {
          return true;
        }
      }
      return false;
    }
    clear() {
      this.map.clear();
    }
    *keys() {
      for (let A of this.map) {
        yield A.key;
      }
    }
    *values() {
      for (let A of this.map) {
        yield A.value;
      }
    }
    *entries() {
      for (let A of this.map) {
        yield [A.key, A.value];
      }
    }
  }
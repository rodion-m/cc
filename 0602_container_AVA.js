class AVA {
  constructor(A, B) {
    this.path = A;
    this._removeWatcher = B;
    this.items = new Set();
  }
  add(A) {
    let {
      items: B
    } = this;
    if (!B) {
      return;
    }
    if (A !== tFA && A !== sY9) {
      B.add(A);
    }
  }
  async remove(A) {
    let {
      items: B
    } = this;
    if (!B) {
      return;
    }
    B.delete(A);
    if (B.size > 0) {
      return;
    }
    let Q = this.path;
    try {
      await iY9(Q);
    } catch (Z) {
      if (this._removeWatcher) {
        this._removeWatcher(X6.dirname(Q), X6.basename(Q));
      }
    }
  }
  has(A) {
    let {
      items: B
    } = this;
    if (!B) {
      return;
    }
    return B.has(A);
  }
  getChildren() {
    let {
      items: A
    } = this;
    if (!A) {
      return [];
    }
    return [...A.values()];
  }
  dispose() {
    this.items.clear();
    this.path = "";
    this._removeWatcher = uz1;
    this.items = GI9;
    Object.freeze(this);
  }
}
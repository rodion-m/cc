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
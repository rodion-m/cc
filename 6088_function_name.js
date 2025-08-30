get name() {
    let B = t1._ts_language_name(this[0]);
    if (B === 0) {
      return null;
    }
    return t1.UTF8ToString(B);
  }
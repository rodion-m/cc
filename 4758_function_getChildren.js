getChildren() {
    let {
      items: A
    } = this;
    if (!A) {
      return [];
    }
    return [...A.values()];
  }
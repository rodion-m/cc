async *iterPages() {
    let A = this;
    yield A;
    while (A.hasNextPage()) {
      A = await A.getNextPage();
      yield A;
    }
  }
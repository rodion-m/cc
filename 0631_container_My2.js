class My2 {
  constructor(A, B, Q, Z) {
    UT1.set(this, undefined);
    eQ(this, UT1, A, "f");
    this.options = Z;
    this.response = B;
    this.body = Q;
  }
  hasNextPage() {
    if (!this.getPaginatedItems().length) {
      return false;
    }
    return this.nextPageRequestOptions() != null;
  }
  async getNextPage() {
    let A = this.nextPageRequestOptions();
    if (!A) {
      throw new LQ("No next page expected; please check `.hasNextPage()` before calling `.getNextPage()`.");
    }
    return await kA(this, UT1, "f").requestAPIList(this.constructor, A);
  }
  async *iterPages() {
    let A = this;
    yield A;
    while (A.hasNextPage()) {
      A = await A.getNextPage();
      yield A;
    }
  }
  async *[(UT1 = new WeakMap(), Symbol.asyncIterator)]() {
    for await (let A of this.iterPages()) {
      for (let B of A.getPaginatedItems()) {
        yield B;
      }
    }
  }
}
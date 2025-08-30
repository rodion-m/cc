async *[(UT1 = new WeakMap(), Symbol.asyncIterator)]() {
    for await (let A of this.iterPages()) {
      for (let B of A.getPaginatedItems()) {
        yield B;
      }
    }
  }
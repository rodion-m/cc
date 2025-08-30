async *[Symbol.asyncIterator]() {
    let A = await this;
    for await (let B of A) {
      yield B;
    }
  }
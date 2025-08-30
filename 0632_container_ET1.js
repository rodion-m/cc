class ET1 extends Tu {
  constructor(A, B, Q) {
    super(A, B, async (Z, G) => new Q(Z, G.response, await CT1(Z, G), G.options));
  }
  async *[Symbol.asyncIterator]() {
    let A = await this;
    for await (let B of A) {
      yield B;
    }
  }
}
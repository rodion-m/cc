class Tu extends Promise {
  constructor(A, B, Q = CT1) {
    super(Z => {
      Z(null);
    });
    this.responsePromise = B;
    this.parseResponse = Q;
    k71.set(this, undefined);
    eQ(this, k71, A, "f");
  }
  _thenUnwrap(A) {
    return new Tu(kA(this, k71, "f"), this.responsePromise, async (B, Q) => eW0(A(await this.parseResponse(B, Q), Q), Q.response));
  }
  asResponse() {
    return this.responsePromise.then(A => A.response);
  }
  async withResponse() {
    let [A, B] = await Promise.all([this.parse(), this.asResponse()]);
    return {
      data: A,
      response: B,
      request_id: B.headers.get("request-id")
    };
  }
  parse() {
    if (!this.parsedPromise) {
      this.parsedPromise = this.responsePromise.then(A => this.parseResponse(kA(this, k71, "f"), A));
    }
    return this.parsedPromise;
  }
  then(A, B) {
    return this.parse().then(A, B);
  }
  catch(A) {
    return this.parse().catch(A);
  }
  finally(A) {
    return this.parse().finally(A);
  }
}
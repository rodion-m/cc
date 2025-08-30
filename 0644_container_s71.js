class s71 extends dI {
  create(A, B) {
    return this._client.post("/v1/messages/batches", {
      body: A,
      ...B
    });
  }
  retrieve(A, B) {
    return this._client.get(FF`/v1/messages/batches/${A}`, B);
  }
  list(A = {}, B) {
    return this._client.getAPIList("/v1/messages/batches", Xw, {
      query: A,
      ...B
    });
  }
  delete(A, B) {
    return this._client.delete(FF`/v1/messages/batches/${A}`, B);
  }
  cancel(A, B) {
    return this._client.post(FF`/v1/messages/batches/${A}/cancel`, B);
  }
  async results(A, B) {
    let Q = await this.retrieve(A);
    if (!Q.results_url) {
      throw new LQ(`No batch \`results_url\`; Has it finished processing? ${Q.processing_status} - ${Q.id}`);
    }
    return this._client.get(Q.results_url, {
      ...B,
      headers: I8([{
        Accept: "application/binary"
      }, B?.headers]),
      stream: true,
      __binaryResponse: true
    })._thenUnwrap((Z, G) => to.fromResponse(G.response, G.controller));
  }
}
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
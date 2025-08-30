class n_ extends dI {
  create(A, B) {
    let {
      betas: Q,
      ...Z
    } = A;
    return this._client.post("/v1/complete", {
      body: Z,
      timeout: this._client._options.timeout ?? 600000,
      ...B,
      headers: I8([{
        ...(Q?.toString() != null ? {
          "anthropic-beta": Q?.toString()
        } : undefined)
      }, B?.headers]),
      stream: A.stream ?? false
    });
  }
}
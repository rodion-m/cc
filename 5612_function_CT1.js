async function CT1(A, B) {
  let {
    response: Q,
    requestLogID: Z,
    retryOfRequestLogID: G,
    startTime: Y
  } = B;
  let I = await (async () => {
    if (B.options.stream) {
      fW(A).debug("response", Q.status, Q.url, Q.headers, Q.body);
      if (B.options.__streamClass) {
        return B.options.__streamClass.fromSSEResponse(Q, B.controller);
      }
      return XV.fromSSEResponse(Q, B.controller);
    }
    if (Q.status === 204) {
      return null;
    }
    if (B.options.__binaryResponse) {
      return Q;
    }
    let J = Q.headers.get("content-type")?.split(";")[0]?.trim();
    if (J?.includes("application/json") || J?.endsWith("+json")) {
      let V = await Q.json();
      return eW0(V, Q);
    }
    return await Q.text();
  })();
  fW(A).debug(`[${Z}] response parsed`, HP({
    retryOfRequestLogID: G,
    url: Q.url,
    status: Q.status,
    body: I,
    durationMs: Date.now() - Y
  }));
  return I;
}
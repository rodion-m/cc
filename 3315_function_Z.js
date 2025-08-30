function Z$(A, B) {
  B = B || {};
  let Q = {};
  function Z(X, F, V, K) {
    if (P0.isPlainObject(X) && P0.isPlainObject(F)) {
      return P0.merge.call({
        caseless: K
      }, X, F);
    } else if (P0.isPlainObject(F)) {
      return P0.merge({}, F);
    } else if (P0.isArray(F)) {
      return F.slice();
    }
    return F;
  }
  function G(X, F, V, K) {
    if (!P0.isUndefined(F)) {
      return Z(X, F, V, K);
    } else if (!P0.isUndefined(X)) {
      return Z(undefined, X, V, K);
    }
  }
  function Y(X, F) {
    if (!P0.isUndefined(F)) {
      return Z(undefined, F);
    }
  }
  function I(X, F) {
    if (!P0.isUndefined(F)) {
      return Z(undefined, F);
    } else if (!P0.isUndefined(X)) {
      return Z(undefined, X);
    }
  }
  function W(X, F, V) {
    if (V in B) {
      return Z(X, F);
    } else if (V in A) {
      return Z(undefined, X);
    }
  }
  let J = {
    url: Y,
    method: Y,
    data: Y,
    baseURL: I,
    transformRequest: I,
    transformResponse: I,
    paramsSerializer: I,
    timeout: I,
    timeoutMessage: I,
    withCredentials: I,
    withXSRFToken: I,
    adapter: I,
    responseType: I,
    xsrfCookieName: I,
    xsrfHeaderName: I,
    onUploadProgress: I,
    onDownloadProgress: I,
    decompress: I,
    maxContentLength: I,
    maxBodyLength: I,
    beforeRedirect: I,
    transport: I,
    httpAgent: I,
    httpsAgent: I,
    cancelToken: I,
    socketPath: I,
    responseEncoding: I,
    validateStatus: W,
    headers: (X, F, V) => G(Wv0(X), Wv0(F), V, true)
  };
  P0.forEach(Object.keys(Object.assign({}, A, B)), function X(F) {
    let V = J[F] || G;
    let K = V(A[F], B[F], F);
    if (!P0.isUndefined(K) || V === W) {
      Q[F] = K;
    }
  });
  return Q;
}
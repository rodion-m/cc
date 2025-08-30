A => {
  let B = Z$({}, A);
  let {
    data: Q,
    withXSRFToken: Z,
    xsrfHeaderName: G,
    xsrfCookieName: Y,
    headers: I,
    auth: W
  } = B;
  B.headers = I = hZ.from(I);
  B.url = eb(Af(B.baseURL, B.url, B.allowAbsoluteUrls), A.params, A.paramsSerializer);
  if (W) {
    I.set("Authorization", "Basic " + btoa((W.username || "") + ":" + (W.password ? unescape(encodeURIComponent(W.password)) : "")));
  }
  let J;
  if (P0.isFormData(Q)) {
    if (i5.hasStandardBrowserEnv || i5.hasStandardBrowserWebWorkerEnv) {
      I.setContentType(undefined);
    } else if ((J = I.getContentType()) !== false) {
      let [X, ...F] = J ? J.split(";").map(V => V.trim()).filter(Boolean) : [];
      I.setContentType([X || "multipart/form-data", ...F].join("; "));
    }
  }
  if (i5.hasStandardBrowserEnv) {
    if (Z && P0.isFunction(Z)) {
      Z = Z(B);
    }
    if (Z || Z !== false && Yv0(B.url)) {
      let X = G && Y && Iv0.read(Y);
      if (X) {
        I.set(G, X);
      }
    }
  }
  return B;
}
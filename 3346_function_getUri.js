getUri(A) {
    A = Z$(this.defaults, A);
    let B = Af(A.baseURL, A.url, A.allowAbsoluteUrls);
    return eb(B, A.params, A.paramsSerializer);
  }
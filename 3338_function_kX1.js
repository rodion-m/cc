function kX1(A) {
  om1(A);
  A.headers = hZ.from(A.headers);
  A.data = X21.call(A, A.transformRequest);
  if (["post", "put", "patch"].indexOf(A.method) !== -1) {
    A.headers.setContentType("application/x-www-form-urlencoded", false);
  }
  return yX1.getAdapter(A.adapter || Bl.adapter)(A).then(function Q(Z) {
    om1(A);
    Z.data = X21.call(A, A.transformResponse, Z);
    Z.headers = hZ.from(Z.headers);
    return Z;
  }, function Q(Z) {
    if (!F21(Z)) {
      om1(A);
      if (Z && Z.response) {
        Z.response.data = X21.call(A, A.transformResponse, Z.response);
        Z.response.headers = hZ.from(Z.response.headers);
      }
    }
    return Promise.reject(Z);
  });
}
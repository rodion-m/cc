function fq(A, B, Q) {
  let Z = Q.config.validateStatus;
  if (!Q.status || !Z || Z(Q.status)) {
    A(Q);
  } else {
    B(new c2("Request failed with status code " + Q.status, [c2.ERR_BAD_REQUEST, c2.ERR_BAD_RESPONSE][Math.floor(Q.status / 100) - 4], Q.config, Q.request, Q));
  }
}
function lr2(A, B) {
  let {
    socketPath: Q
  } = B;
  let G = ["--unshare-net", "--bind", "/", "/", "--dev", "/dev", "--bind", Q, Q, ...["HTTP_PROXY=http://localhost:3128", "HTTPS_PROXY=http://localhost:3128", "ALL_PROXY=http://localhost:3128"].flatMap(I => ["--setenv", ...I.split("=")]), "--", "bash", "-c", JN6(Q, A)];
  let Y = fj1.default.quote(["bwrap", ...G]);
  x1("[NetworkSandbox] Wrapped command with bwrap");
  return Y;
}
function cr2(A, B) {
  let Q = WN6(B);
  let Z = bj1(Q);
  let G = [`HTTP_PROXY=http://localhost:${B}`, `HTTPS_PROXY=http://localhost:${B}`, `ALL_PROXY=http://localhost:${B}`].join("; export ");
  let Y = dr2.default.quote([`export ${G} && eval ${A}`]);
  let I = `/usr/bin/sandbox-exec -p ${Z} bash -c ${Y}`;
  x1("[NetworkSandbox macOS] Wrapped command with sandbox-exec");
  return I;
}
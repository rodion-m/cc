function Q2(A, B, Q = {
  timeout: bB1 * 10 * vB1,
  preserveOutputOnError: true,
  useCwd: true
}) {
  return P3(A, B, {
    abortSignal: Q.abortSignal,
    timeout: Q.timeout,
    preserveOutputOnError: Q.preserveOutputOnError,
    cwd: Q.useCwd ? BA() : undefined,
    env: Q.env
  });
}
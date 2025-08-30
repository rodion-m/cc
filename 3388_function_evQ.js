({
  timedOut: A,
  timeout: B,
  errorCode: Q,
  signal: Z,
  signalDescription: G,
  exitCode: Y,
  isCanceled: I
}) => {
  if (A) {
    return `timed out after ${B} milliseconds`;
  }
  if (I) {
    return "was canceled";
  }
  if (Q !== undefined) {
    return `failed with ${Q}`;
  }
  if (Z !== undefined) {
    return `was killed with ${Z} (${G})`;
  }
  if (Y !== undefined) {
    return `failed with exit code ${Y}`;
  }
  return "failed";
}
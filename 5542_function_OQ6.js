function OQ6({
  processPwd: A,
  originalCwd: B
}) {
  let {
    resolvedPath: Q,
    isSymlink: Z
  } = OK(M1(), A);
  if (Z) {
    return Q === MQ6(B);
  } else {
    return false;
  }
}
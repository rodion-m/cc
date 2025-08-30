({
  forceKillAfterTimeout: A = true
}) => {
  if (A === true) {
    return GbQ;
  }
  if (!Number.isFinite(A) || A < 0) {
    throw new TypeError(`Expected the \`forceKillAfterTimeout\` option to be a non-negative integer, got \`${A}\` (${typeof A})`);
  }
  return A;
}
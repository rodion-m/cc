({
  timeout: A
}) => {
  if (A !== undefined && (!Number.isFinite(A) || A < 0)) {
    throw new TypeError(`Expected the \`timeout\` option to be a non-negative integer, got \`${A}\` (${typeof A})`);
  }
}
({
  env: A,
  extendEnv: B,
  preferLocal: Q,
  localDir: Z,
  execPath: G
}) => {
  let Y = B ? {
    ...LK1.env,
    ...A
  } : A;
  if (Q) {
    return Go0({
      env: Y,
      cwd: Z,
      execPath: G
    });
  }
  return Y;
}
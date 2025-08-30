async function ud(A, B, Q, Z) {
  let {
    code: G,
    stdout: Y,
    stderr: I
  } = await P3("git", A, {
    cwd: B,
    abortSignal: Z
  });
  if (G !== 0) {
    zA(`Checkpointing: ${Q}: code=${G}, stdout=${Y}, stderr=${I}`);
    throw new Error(`${Q}`);
  }
  return {
    stdout: Y,
    stderr: I
  };
}
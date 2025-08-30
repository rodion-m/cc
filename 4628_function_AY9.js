async function AY9(A, B) {
  let {
    code: Q
  } = await P3("git", ["check-ignore", A], {
    preserveOutputOnError: false,
    cwd: B
  });
  return Q === 0;
}
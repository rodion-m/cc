async () => {
  let {
    stdout: A
  } = await Q2("git", ["status", "--porcelain"], {
    preserveOutputOnError: false
  });
  return A.trim().length === 0;
}
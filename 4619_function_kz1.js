async () => {
  let {
    stdout: A
  } = await Q2("git", ["rev-parse", "--abbrev-ref", "HEAD"], {
    preserveOutputOnError: false
  });
  return A.trim();
}
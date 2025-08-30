async () => {
  let {
    stdout: A
  } = await Q2("git", ["rev-parse", "HEAD"]);
  return A.trim();
}
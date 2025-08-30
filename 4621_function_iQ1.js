async () => {
  let {
    stdout: A,
    code: B
  } = await Q2("git", ["remote", "get-url", "origin"], {
    preserveOutputOnError: false
  });
  if (B === 0) {
    return A.trim();
  } else {
    return null;
  }
}
function fyB(A) {
  try {
    jD5("git", ["rev-parse", "--is-inside-work-tree"], {
      cwd: A,
      stdio: "ignore"
    });
  } catch (B) {
    return false;
  }
  return true;
}
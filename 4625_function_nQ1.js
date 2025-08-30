async () => {
  try {
    let {
      stdout: A,
      code: B
    } = await Q2("git", ["worktree", "list"], {
      preserveOutputOnError: false
    });
    if (B !== 0) {
      return 0;
    }
    return A.trim().split(`
`).length;
  } catch (A) {
    return 0;
  }
}
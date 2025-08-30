async A => {
  try {
    let B = A || `Claude Code auto-stash - ${new Date().toISOString()}`;
    let {
      untracked: Q
    } = await or1();
    if (Q.length > 0) {
      let {
        code: G
      } = await Q2("git", ["add", ...Q], {
        preserveOutputOnError: false
      });
      if (G !== 0) {
        return false;
      }
    }
    let {
      code: Z
    } = await Q2("git", ["stash", "push", "--message", B], {
      preserveOutputOnError: false
    });
    return Z === 0;
  } catch (B) {
    return false;
  }
}
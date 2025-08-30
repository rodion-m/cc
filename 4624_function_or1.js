async () => {
  let {
    stdout: A
  } = await Q2("git", ["status", "--porcelain"], {
    preserveOutputOnError: false
  });
  let B = [];
  let Q = [];
  A.trim().split(`
`).filter(Z => Z.length > 0).forEach(Z => {
    let G = Z.substring(0, 2);
    let Y = Z.substring(2).trim();
    if (G === "??") {
      Q.push(Y);
    } else if (Y) {
      B.push(Y);
    }
  });
  return {
    tracked: B,
    untracked: Q
  };
}
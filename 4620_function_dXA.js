async () => {
  let {
    stdout: A,
    code: B
  } = await Q2("git", ["symbolic-ref", "refs/remotes/origin/HEAD"], {
    preserveOutputOnError: false
  });
  if (B === 0) {
    let G = A.trim().match(/refs\/remotes\/origin\/(.+)/);
    if (G && G[1]) {
      return G[1];
    }
  }
  let {
    stdout: Q,
    code: Z
  } = await Q2("git", ["branch", "-r"], {
    preserveOutputOnError: false
  });
  if (Z === 0) {
    let G = Q.trim().split(`
`).map(Y => Y.trim());
    for (let Y of ["main", "master"]) {
      if (G.some(I => I.includes(`origin/${Y}`))) {
        return Y;
      }
    }
  }
  return "main";
}
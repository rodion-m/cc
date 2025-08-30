async A => {
  let {
    code: B
  } = await P3("git", ["rev-parse", "--is-inside-work-tree"], {
    preserveOutputOnError: false,
    cwd: A
  });
  return B === 0;
}
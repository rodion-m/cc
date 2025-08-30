async () => {
  let {
    code: A
  } = await Q2("git", ["rev-parse", "--is-inside-work-tree"]);
  return A === 0;
}
async function qP0() {
  let {
    stdout: A
  } = await Q2("git", ["branch", "--show-current"]);
  return A.trim();
}
async function e_6(A) {
  let {
    stdout: B
  } = await Q2(A, ["--list-extensions", "--show-versions"], {
    env: kk1()
  });
  let Q = B?.split(`
`) || [];
  for (let Z of Q) {
    let [G, Y] = Z.split("@");
    if (G === "anthropic.claude-code" && Y) {
      return Y;
    }
  }
  return null;
}
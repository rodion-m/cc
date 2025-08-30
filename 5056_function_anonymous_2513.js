() => {
  let A = KQ();
  try {
    return an4(rn4("git rev-parse --show-toplevel", {
      cwd: A,
      encoding: "utf8",
      stdio: ["pipe", "pipe", "ignore"]
    }).trim());
  } catch {
    return NN2(A);
  }
}
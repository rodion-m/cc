async function rM5(A) {
  try {
    let {
      stdout: B,
      code: Q
    } = await P3("git", ["rev-parse", "--show-toplevel"], {
      cwd: A
    });
    if (Q === 0) {
      return B.trim();
    }
  } catch (B) {}
  return A;
}
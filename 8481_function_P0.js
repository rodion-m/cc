async function $P0() {
  let A = new Set();
  let [B, Q] = await Promise.all([_z1(), o2() ? Jo() : Promise.resolve(true)]);
  if (Q) {
    A.add("needsLogin");
  }
  if (!B) {
    A.add("needsGitStash");
  }
  return A;
}
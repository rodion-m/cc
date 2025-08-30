async () => {
  let A = [];
  if (await sp("npm")) {
    A.push("npm");
  }
  if (await sp("yarn")) {
    A.push("yarn");
  }
  if (await sp("pnpm")) {
    A.push("pnpm");
  }
  return A;
}
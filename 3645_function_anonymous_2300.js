async () => {
  let A = [];
  if (await sp("bun")) {
    A.push("bun");
  }
  if (await sp("deno")) {
    A.push("deno");
  }
  if (await sp("node")) {
    A.push("node");
  }
  return A;
}
async () => {
  let {
    code: A
  } = await Q2("git", ["rev-parse", "@{u}"], {
    preserveOutputOnError: false
  });
  return A === 0;
}
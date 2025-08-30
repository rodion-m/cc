async () => {
  let {
    code: A
  } = await Q2("test", ["-f", "/.dockerenv"]);
  if (A !== 0) {
    return false;
  }
  return process.platform === "linux";
}
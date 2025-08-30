() => {
  if (JQ() === "windows") {
    let A = JXA();
    process.env.SHELL = A;
    x1(`Using bash path: "${A}"`);
  }
}
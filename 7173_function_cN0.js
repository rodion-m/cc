async function cN0() {
  let A = M1();
  try {
    if (!A.existsSync(uN0)) {
      return {
        repositories: {}
      };
    }
    let B = A.readFileSync(uN0, {
      encoding: "utf-8"
    });
    return JSON.parse(B);
  } catch (B) {
    zA(`Failed to load plugin config: ${B}`);
    return {
      repositories: {}
    };
  }
}
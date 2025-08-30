function Gu(A) {
  let B = M1();
  try {
    if (!B.existsSync(A)) {
      return null;
    }
    return B.readFileSync(A, {
      encoding: "utf8"
    }).split(`
`);
  } catch {
    return null;
  }
}
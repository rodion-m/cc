function Oq6() {
  let A = {};
  let B = process.env.ANTHROPIC_CUSTOM_HEADERS;
  if (!B) {
    return A;
  }
  let Q = B.split(/\n|\r\n/);
  for (let Z of Q) {
    if (!Z.trim()) {
      continue;
    }
    let G = Z.match(/^\s*(.*?)\s*:\s*(.*?)\s*$/);
    if (G) {
      let [, Y, I] = G;
      if (Y && I !== undefined) {
        A[Y] = I;
      }
    }
  }
  return A;
}
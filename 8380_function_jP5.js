function jP5(A) {
  let B = M1();
  try {
    let {
      buffer: Q
    } = B.readSync(A, {
      length: 512
    });
    let Z = Q.toString("utf8");
    let G = Z.indexOf(`
`);
    if (G === -1) {
      return JSON.parse(Z.trim()).type === "summary";
    }
    let Y = Z.substring(0, G);
    return JSON.parse(Y).type === "summary";
  } catch {
    return false;
  }
}
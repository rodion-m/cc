async function idB() {
  let A = E4();
  let B = setTimeout(() => {
    A.abort();
  }, 10000);
  try {
    let [Q, Z] = await Promise.all([Ly(["--files", "--follow", "--hidden"], ".", A.signal).then(I => I.map(W => WJ.relative(KQ(), W))), fR5()]);
    let G = [...Q, ...Z];
    return [...bR5(G), ...G];
  } finally {
    clearTimeout(B);
  }
}
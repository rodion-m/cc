async function GBB() {
  if (jk1) {
    jk1.abort();
  }
  jk1 = E4();
  let A = jk1.signal;
  await n_6();
  let B = Date.now();
  while (Date.now() - B < 30000 && !A.aborted) {
    let Q = await uZ1(false);
    if (A.aborted) {
      return null;
    }
    if (Q.length === 1) {
      return Q[0];
    }
    await new Promise(Z => setTimeout(Z, 1000));
  }
  return null;
}
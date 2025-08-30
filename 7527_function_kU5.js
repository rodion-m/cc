async function kU5(A, B = false) {
  let Q = await VO0(A);
  let {
    installPath: Z,
    stagingPath: G
  } = KO0(Q);
  x1(`Checking for native installer update to version ${Q}`);
  if (!(await wvB(Z, async () => {
    if (!yU5(Q) || B) {
      x1(B ? `Force reinstalling native installer version ${Q}` : `Downloading native installer version ${Q}`);
      let W = await EvB(Q, G);
      jU5(Q, W);
    } else {
      x1(`Version ${Q} already installed, updating symlink`);
    }
    let I = y01();
    _U5(I.executable, Z);
  }, 3))) {
    return false;
  }
  x1(`Successfully updated to version ${Q}`);
  return true;
}
async function pU(A) {
  try {
    Fx6(A);
    let B = process.env.BROWSER;
    let Q = process.platform;
    if (Q === "win32") {
      if (B) {
        let {
          code: G
        } = await Q2(B, [`"${A}"`]);
        return G === 0;
      }
      let {
        code: Z
      } = await Q2("rundll32", ["url,OpenURL", A], {});
      return Z === 0;
    } else {
      let Z = B || (Q === "darwin" ? "open" : "xdg-open");
      let {
        code: G
      } = await Q2(Z, [A]);
      return G === 0;
    }
  } catch (B) {
    return false;
  }
}
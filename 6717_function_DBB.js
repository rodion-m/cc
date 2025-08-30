async function DBB(A, B, Q, Z) {
  GBB().then(A);
  let G = V0().autoInstallIdeExtension ?? true;
  if (process.env.CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL !== "true" && G) {
    let Y = B ?? hD0();
    if (Y) {
      gD0(Y).then(async I => {
        r_6(Y).catch(W => {
          return {
            installed: false,
            error: W.message || "Installation failed",
            installedVersion: null,
            ideType: Y
          };
        }).then(W => {
          Z(W);
          if (W?.installed) {
            GBB().then(A);
          }
          if (!I && W?.installed === true && !_D0()) {
            Q();
          }
        });
      });
    }
  }
}
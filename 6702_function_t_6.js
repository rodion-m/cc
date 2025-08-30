async function t_6(A) {
  if (bD0(A)) {
    let B = FBB(A);
    if (B) {
      if ((await BP("tengu-ext-vscode-install-from-marketplace", undefined))?.fromMarketplace) {
        let Z = await e_6(B);
        if (!Z || YBB.lt(Z, xD0())) {
          await new Promise(Y => {
            setTimeout(Y, 500);
          });
          let G = await P3(B, ["--force", "--install-extension", "anthropic.claude-code"], {
            env: kk1()
          });
          if (G.code !== 0) {
            throw new Error(`${G.code}: ${G.error} ${G.stderr}`);
          }
          Z = xD0();
        }
        return Z;
      } else {
        let [Z, G] = await s_6("claude-code.vsix");
        try {
          let Y = await P3(B, ["--force", "--install-extension", G], {
            env: kk1()
          });
          if (Y.code !== 0) {
            throw new Error(`${Y.code}: ${Y.error} ${Y.stderr}`);
          }
          return xD0();
        } finally {
          Z();
        }
      }
    }
  } else if (lU(A) && JQ() !== "wsl") {
    return await e2B(A, Te(JBB, "vendor", "claude-code-jetbrains-plugin"));
  }
  return null;
}